<p align="right"><a href="README.md" lang="en">English</a> · <strong>Español</strong></p>

<p align="center"><img src="docs/figures/biblioteca.svg" width="78" alt="Estantería de la biblioteca"></p>
<h1 align="center">Biblioteca universitaria</h1>
<p align="center">API REST para gestionar el catálogo, los ejemplares y los préstamos</p>
<p align="center"><strong>NestJS</strong> · TypeScript · Oracle XE · TypeORM · MongoDB · Redis</p>

[Recorrido de un préstamo](#recorrido-de-un-préstamo) · [Arquitectura](#arquitectura) · [Base de datos](#base-de-datos) · [Prueba local](#prueba-local) · [Rutas](#rutas-de-consulta)

En una biblioteca puede haber tres copias de un mismo libro. Si alguien se lleva una, las otras dos siguen disponibles. Esa diferencia entre el **libro** que aparece en el catálogo y el **ejemplar** que sale de la estantería es el punto de partida de esta API.

Desarrollamos el sistema en equipo durante el sexto semestre de Ingeniería Informática. Partimos de tres preguntas que surgen en el mostrador. ¿Qué ejemplares están disponibles? ¿Quién tiene prestada cada copia? ¿Cuándo debe devolverla?

El [conjunto de ejemplo](scripts/01_init.sql) incluye **36 libros, 84 ejemplares y 189 usuarios**. Son datos de práctica del proyecto académico.

## Recorrido de un préstamo

Para registrar la salida de un ejemplar, la API recibe el identificador del usuario y el de la copia. Oracle comprueba que la copia esté disponible, revisa cuántos préstamos tiene la persona y calcula la fecha de devolución.

<picture>
  <source media="(max-width: 640px)" srcset="docs/figures/loan.es.narrow.svg">
  <img src="docs/figures/loan.es.svg" width="100%" alt="Selección de una copia disponible, registro del préstamo, devolución sobre el mismo ID y actualización del historial.">
</picture>

Los préstamos activos y atrasados cuentan para el límite. Los [disparadores de Oracle](scripts/01_init.sql) aplican estas reglas al crear el préstamo.

| Tipo de usuario | Plazo | Préstamos simultáneos |
| --- | ---: | ---: |
| Estudiante | 7 días | 5 |
| Profesor | 30 días | 10 |
| Administrativo | 15 días | 3 |

Al devolver la copia, [el servicio](src/modules/prestamos/prestamo.service.ts) actualiza la fecha real en el préstamo original. Oracle cambia su estado a `devuelto`, libera el ejemplar y registra la transición en el historial. El identificador del préstamo se conserva durante todo el recorrido.

## Arquitectura

La API separa las operaciones que cambian los datos de las consultas que los presentan. En el diagrama se puede seguir una solicitud desde [NestJS](src/app.module.ts) hasta el registro en Oracle y la actualización de la vista que recibe el lector.

<picture>
  <source media="(max-width: 640px)" srcset="docs/figures/architecture.es.narrow.svg">
  <img src="docs/figures/architecture.es.svg" width="100%" alt="NestJS escribe en Oracle mediante TypeORM. El bus publica en Redis y activa la sincronización con MongoDB. La consulta por ID puede recurrir a Oracle.">
</picture>

- **Escritura.** [TypeORM](src/common/database/oracle.module.ts) guarda el préstamo en Oracle. El servicio vuelve a leer la fila para incluir el vencimiento calculado por la base de datos.
- **Eventos.** El [bus de eventos](src/common/events/event-bus.service.ts) publica en el canal `events` de Redis y avisa a los manejadores locales. Los eventos de préstamo incluyen los identificadores del préstamo, el usuario y el ejemplar.
- **Consulta.** El [modelo de lectura](src/modules/prestamos/read-models/prestamo.read-model.ts) reúne en MongoDB la información que suele consultarse en conjunto. Si la búsqueda de un préstamo por ID falla o no encuentra el documento, el servicio consulta Oracle.

Los cambios pueden tardar en reflejarse en MongoDB. El [proceso de sincronización inicial](src/common/sync/init-sync.service.ts) reconstruye las vistas desde Oracle al arrancar la aplicación. Redis Pub/Sub distribuye los avisos entre instancias sin conservar una cola para reproducirlos después.

## Base de datos

El [esquema de Oracle](scripts/01_init.sql) contiene 11 tablas permanentes, 2 temporales, 9 secuencias y 19 disparadores. Las flechas continuas van desde la tabla referenciada hacia la que guarda la clave foránea.

<picture>
  <source media="(max-width: 640px)" srcset="docs/figures/schema.es.narrow.svg">
  <img src="docs/figures/schema.es.svg" width="100%" alt="Libros se relaciona con autores, categorías y editoriales. Un ejemplar vincula el libro con su ubicación y cada préstamo relaciona un usuario con una copia. El historial se enlaza por prestamo_id.">
</picture>

Un libro puede tener varios autores y pertenecer a varias categorías. Las tablas `Libros_Autores` y `Libros_Categorias` guardan esas asociaciones. Cada ejemplar apunta a un libro y puede tener una ubicación física.

`Historial_Prestamos` conserva los identificadores y los estados de cada cambio. La línea discontinua representa el vínculo por `prestamo_id`. El esquema no declara una clave foránea entre esas dos tablas.

## Prueba local

Para la demostración usamos Node.js 22, npm, PowerShell 7.4 o posterior y Docker con contenedores Linux. El ejemplo inicia tres contenedores temporales con puertos asignados en la máquina local. La primera descarga de Oracle XE puede tardar varios minutos.

```powershell
git clone https://github.com/YeisonMunoz69/biblioteca-backend.git
cd biblioteca-backend
npm ci
npm run build
```

<details>
<summary><strong>1. Preparar las bases de datos y arrancar la API</strong></summary>

En una terminal de PowerShell, sitúate en la raíz del proyecto. El bloque crea credenciales temporales y carga el esquema de ejemplo. Mantén esta sesión abierta mientras haces la prueba. La API usa el puerto 3000. Haz la prueba en una red privada.

```powershell
$env:APP_USER = 'BIB_DEMO'
$env:APP_USER_PASSWORD = 'B7' + [guid]::NewGuid().ToString('N').Substring(0,20)
$env:ORACLE_PASSWORD = 'D8' + [guid]::NewGuid().ToString('N').Substring(0,20)

$ora = docker run --rm -d -p 127.0.0.1::1521 -e ORACLE_PASSWORD -e APP_USER -e APP_USER_PASSWORD gvenzl/oracle-xe:18
$mongo = docker run --rm -d -p 127.0.0.1::27017 mongo:6
$redis = docker run --rm -d -p 127.0.0.1::6379 redis:7-alpine
if (!$ora -or !$mongo -or !$redis) { throw 'Docker' }

$sql = 'sqlplus -s -L "$APP_USER/$APP_USER_PASSWORD@//localhost:1521/XEPDB1"'
for ($i = 0; $i -lt 60; $i++) {
    'exit' | docker exec -i $ora bash -c $sql *> $null
    if ($LASTEXITCODE -eq 0) { break }
    Start-Sleep -Seconds 3
}
if ($i -eq 60) { throw 'Oracle XE' }

$OutputEncoding = [Text.UTF8Encoding]::new($false)
Get-Content -Raw -Encoding utf8 scripts/01_init.sql | docker exec -i $ora bash -c $sql
if ($LASTEXITCODE -ne 0) { throw '01_init.sql' }

$env:ORACLE_USER = $env:APP_USER
$env:ORACLE_PASSWORD = $env:APP_USER_PASSWORD
$env:ORACLE_CONNECTION_STRING = "$(docker port $ora 1521/tcp)/XEPDB1"
$env:MONGODB_AUTH = 'true'
$env:MONGODB_URI = "mongodb://$(docker port $mongo 27017/tcp)/biblioteca"
$env:REDIS_HOST = '127.0.0.1'
$env:REDIS_PORT = (docker port $redis 6379/tcp).Split(':')[-1]
$env:PORT = '3000'
npm run start:prod
```

Espera el mensaje `Sincronización inicial completa.` Puedes comprobar el estado del proceso en [localhost:3000/api/health](http://127.0.0.1:3000/api/health). La ruta informa si la API responde. La sincronización tiene su propio registro de actividad.

</details>

### 2. Prestar y devolver el ejemplar 6

En la instalación de ejemplo, el usuario 1 es estudiante y el ejemplar 6 está disponible. Ejecuta el siguiente bloque en otra terminal de PowerShell. El código usa el ID que devuelve la API, que puede ser distinto del número de la copia.

```powershell
$api = 'http://127.0.0.1:3000/api'
$datos = @{ usuarioId = 1; ejemplarId = 6 } | ConvertTo-Json
$prestamo = Invoke-RestMethod "$api/prestamos" -Method Post -ContentType 'application/json' -Body $datos
$id = $prestamo.id
$prestamo | Format-List id, estado, fechaDevolucionPrevista

Invoke-RestMethod "$api/ejemplares/6" | Format-List id, estado
Invoke-RestMethod "$api/prestamos/$id/devolver" -Method Patch -ContentType 'application/json' -Body '{}' |
    Format-List id, estado, fechaDevolucionReal
Invoke-RestMethod "$api/ejemplares/6" | Format-List id, estado
Invoke-RestMethod "$api/historial-prestamos/prestamo/$id" |
    ForEach-Object { $_ | Format-List estadoAnterior, estadoNuevo }
```

Comprueba el resultado en las respuestas. El préstamo debe pasar de `activo` a `devuelto` con el mismo ID. El ejemplar pasa de `prestado` a `disponible` y el historial muestra un cambio de estado. El vencimiento corresponde a siete días después del préstamo.

<details>
<summary><strong>3. Cerrar la demostración o conectar servicios propios</strong></summary>

Para terminar la sesión temporal, pulsa `Ctrl+C` en la primera terminal y ejecuta allí el siguiente comando. Docker retirará los tres contenedores creados con `--rm` y se perderán los datos de la demostración.

```powershell
docker stop $ora $mongo $redis
```

Para una instalación propia, consulta las plantillas [.env.example-local](.env.example-local) y [.env.example-docker](.env.example-docker). Configura las conexiones a Oracle, MongoDB y Redis con tus propias credenciales. En la [configuración de MongoDB](src/config/mongodb.config.ts), `MONGODB_AUTH=true` permite usar `MONGODB_URI`.

El [instalador SQL](scripts/01_init.sql) requiere un esquema vacío. Si una instalación anterior conserva los ID de historial de ejemplo, el [ajuste de secuencia](scripts/migrations/01_align_history_sequence.sql) permite avanzar la numeración sin modificar las filas existentes. Ejecútalo como propietario del esquema con la API detenida. Revisa por separado los registros que ya estuvieran duplicados.

</details>

## Rutas de consulta

Todas las rutas parten de `/api`. Los [controladores](src/modules/) también permiten gestionar autores, categorías, editoriales, ubicaciones y usuarios.

| Para consultar | Método y ruta |
| --- | --- |
| Libros con copias disponibles | `GET /api/libros/disponibles` |
| Ejemplares disponibles | `GET /api/ejemplares?estado=disponible` |
| Préstamos activos del usuario 1 | `GET /api/prestamos/usuario/1?estado=activo` |
| Vencimientos en los próximos tres días | `GET /api/prestamos/por-vencer?diasMargen=3` |
| Cambios de un préstamo | `GET /api/historial-prestamos/prestamo/:prestamoId` |

Si dos personas solicitan la misma copia al mismo tiempo, una solicitud puede crear el préstamo (`201`) y la otra recibe un conflicto (`409`). Una segunda devolución del mismo préstamo devuelve `400`. El [controlador de préstamos](src/modules/prestamos/prestamo.controller.ts) define las operaciones y el [servicio](src/modules/prestamos/prestamo.service.ts) aplica las comprobaciones.

## Pruebas y alcance

```powershell
npm test
npm run test:e2e
```

Las [pruebas del servicio](src/modules/prestamos/prestamo.service.spec.ts) cubren la creación, los conflictos y la devolución. Las [pruebas HTTP](test/app.e2e-spec.ts) comprueban las rutas de estado. Ambas se pueden ejecutar sin las bases de datos. Para comprobar la integración de los tres servicios, sigue el ejemplo del préstamo.

El repositorio contiene una API de uso académico. Incluye configuraciones de [Docker Compose](docker-compose.yml) y [Kubernetes](kubernetes/) para explorar el despliegue. La demostración se probó en local. Las rutas de gestión carecen de autenticación y deben utilizarse en un entorno privado.
