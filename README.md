<p align="right"><strong>English</strong> · <a href="README.es.md" lang="es">Español</a></p>

<p align="center"><img src="docs/figures/biblioteca.svg" width="78" alt="Library bookshelf"></p>
<h1 align="center">University library</h1>
<p align="center">A REST API for managing a library catalog, its physical copies and loans</p>
<p align="center"><strong>NestJS</strong> · TypeScript · Oracle XE · TypeORM · MongoDB · Redis</p>

[Loan lifecycle](#loan-lifecycle) · [Architecture](#architecture) · [Database](#database) · [Local demo](#local-demo) · [Queries](#query-endpoints)

A library may own three copies of the same book. When a student checks one out, the other two remain available. The API makes that distinction explicit. A **book** represents a catalog entry, and a **copy** is the physical item that leaves the shelf.

We built this project as a team during our sixth semester in the Ingeniería Informática program. We started with three questions that come up at the circulation desk. Which copies are available? Who has each copy on loan? When is it due?

The [sample dataset](scripts/01_init.sql) contains **36 books, 84 copies and 189 users**. These records are for the academic exercise.

## Loan lifecycle

To check out a copy, the client sends a user ID and a copy ID. Oracle checks availability, counts the borrower’s outstanding loans and sets the due date.

<picture>
  <source media="(max-width: 640px)" srcset="docs/figures/loan.en.narrow.svg">
  <img src="docs/figures/loan.en.svg" width="100%" alt="Select an available copy, check it out, record the return against the same loan ID and update the history.">
</picture>

Active and overdue loans count toward the borrowing limit. The [Oracle triggers](scripts/01_init.sql) apply these rules when a loan is created.

| Borrower | Loan period | Maximum outstanding loans |
| --- | ---: | ---: |
| Student | 7 days | 5 |
| Professor | 30 days | 10 |
| Administrative staff | 15 days | 3 |

When the borrower returns the copy, the [service](src/modules/prestamos/prestamo.service.ts) updates the return date on the original loan. Oracle sets its status to `devuelto`, makes the copy available and records the change in the loan history. The loan ID stays the same throughout.

## Architecture

The API separates operations that change data from queries that present it. The diagram follows a request from [NestJS](src/app.module.ts) to Oracle and the read model that serves the next query.

<picture>
  <source media="(max-width: 640px)" srcset="docs/figures/architecture.en.narrow.svg">
  <img src="docs/figures/architecture.en.svg" width="100%" alt="NestJS writes to Oracle through TypeORM. The event bus publishes to Redis and triggers MongoDB updates. A loan lookup by ID can fall back to Oracle.">
</picture>

- **Writes.** [TypeORM](src/common/database/oracle.module.ts) saves the loan in Oracle. The service reads the row back to include the due date calculated by the database.
- **Events.** The [event bus](src/common/events/event-bus.service.ts) publishes on the Redis `events` channel and notifies local handlers. Loan events carry the loan, user and copy IDs.
- **Reads.** The [MongoDB read model](src/modules/prestamos/read-models/prestamo.read-model.ts) groups the information people usually request together. If a loan lookup by ID fails or the document is missing, the service queries Oracle.

Changes can take time to appear in MongoDB. The [startup sync](src/common/sync/init-sync.service.ts) rebuilds read models from Oracle when the application starts. Redis Pub/Sub distributes notifications across instances without retaining a queue for later replay.

## Database

The [Oracle schema](scripts/01_init.sql) defines 11 permanent tables, 2 temporary tables, 9 sequences and 19 triggers. Solid arrows run from the referenced table to the table that holds the foreign key.

<picture>
  <source media="(max-width: 640px)" srcset="docs/figures/schema.en.narrow.svg">
  <img src="docs/figures/schema.en.svg" width="100%" alt="Books link to authors, categories and publishers. A copy links a book to a location. Each loan links a borrower to a copy. History uses the loan ID.">
</picture>

A book can have several authors and belong to several categories. `Libros_Autores` and `Libros_Categorias` store these associations. Each physical copy references one book and can have a shelf location.

`Historial_Prestamos` keeps the identifiers and states for each change. The dashed line represents the link through `prestamo_id`. The schema does not declare a foreign key between these two tables.

## Local demo

This walkthrough uses Node.js 22, npm, PowerShell 7.4 or later and Docker running Linux containers. It starts three temporary containers on ports assigned to the local machine. The first Oracle XE download may take several minutes.

```powershell
git clone https://github.com/YeisonMunoz69/biblioteca-backend.git
cd biblioteca-backend
npm ci
npm run build
```

<details>
<summary><strong>1. Prepare the databases and start the API</strong></summary>

Use a PowerShell session in the project root. This block creates temporary credentials and loads the sample schema. Keep the session open for the demo. The API uses port 3000. Run this demo on a private network.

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

Wait for `Sincronización inicial completa.` in the log. You can check the process at [localhost:3000/api/health](http://127.0.0.1:3000/api/health). The endpoint reports whether the API responds. The sync process logs its progress separately.

</details>

### 2. Check out and return copy 6

In a fresh installation, user 1 is a student and copy 6 is available. Run this block in a second PowerShell session. It uses the ID returned by the API, which may differ from the copy number.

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

Check the responses. The loan should change from `activo` to `devuelto` with the same ID. The copy goes from `prestado` to `disponible` and the history shows one state change. The due date is seven days after checkout.

<details>
<summary><strong>3. End the demo or connect your own services</strong></summary>

To end the temporary session, press `Ctrl+C` in the first terminal and run this command there. Docker removes the three containers created with `--rm` and discards the demo data.

```powershell
docker stop $ora $mongo $redis
```

For your own installation, see [.env.example-local](.env.example-local) and [.env.example-docker](.env.example-docker). Use your own credentials for Oracle, MongoDB and Redis. In the [MongoDB configuration](src/config/mongodb.config.ts), `MONGODB_AUTH=true` enables the use of `MONGODB_URI`.

The [SQL initializer](scripts/01_init.sql) requires an empty schema. If an earlier installation still uses the sample history IDs, the [sequence adjustment](scripts/migrations/01_align_history_sequence.sql) advances the counter without changing existing rows. Run it as the schema owner with the API stopped. Review any pre-existing duplicates separately.

</details>

## Query endpoints

All routes start with `/api`. The [controllers](src/modules/) also support authors, categories, publishers, locations and users.

| To find | Method and path |
| --- | --- |
| Books with available copies | `GET /api/libros/disponibles` |
| Available copies | `GET /api/ejemplares?estado=disponible` |
| Active loans for user 1 | `GET /api/prestamos/usuario/1?estado=activo` |
| Loans due in the next three days | `GET /api/prestamos/por-vencer?diasMargen=3` |
| Changes to a loan | `GET /api/historial-prestamos/prestamo/:prestamoId` |

If two borrowers request the same copy at the same time, one request can create the loan (`201`) and the other receives a conflict (`409`). Returning the same loan twice yields `400` on the second attempt. The [loan controller](src/modules/prestamos/prestamo.controller.ts) defines these operations and the [service](src/modules/prestamos/prestamo.service.ts) enforces the checks.

## Tests and scope

```powershell
npm test
npm run test:e2e
```

The [service tests](src/modules/prestamos/prestamo.service.spec.ts) cover checkout, conflicts and returns. The [HTTP tests](test/app.e2e-spec.ts) check the status endpoints. Both run without the databases. Follow the loan example to check integration across all three services.

This repository contains an academic API. It includes [Docker Compose](docker-compose.yml) and [Kubernetes](kubernetes/) configurations for exploring deployment. The demo was tested locally. Management endpoints have no authentication and should run in a private environment.
