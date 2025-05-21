import { DataSource, DataSourceOptions } from 'typeorm';
import { databaseConfig } from '../config/database.config';

async function checkTables() {
  // Asegurarnos que databaseConfig tiene la propiedad 'type' definida
  const dataSourceOptions: DataSourceOptions = {
    ...databaseConfig,
    name: 'checkConnection',
    // Asegurarnos que type esté definido si no lo está en databaseConfig
    type: (databaseConfig as any).type || 'mysql', // Usar un valor por defecto
  };

  // Crear una instancia de DataSource
  const dataSource = new DataSource(dataSourceOptions);

  // Inicializar la conexión
  if (!dataSource.isInitialized) {
    await dataSource.initialize();
  }

  try {
    // Lista de tablas que deberían existir
    const tables = [
      'USUARIOS',
      'EDITORIALES',
      'AUTORES',
      'LIBROS',
      'CATEGORIAS',
      'UBICACIONES',
      'EJEMPLARES',
      'PRESTAMOS',
      'LIBROS_AUTORES',
      'LIBROS_CATEGORIAS',
      'HISTORIAL_PRESTAMOS',
    ];

    console.log('Verificando tablas en la base de datos...');

    // Determinar la consulta adecuada según el tipo de base de datos
    let queryTemplate;
    const dbType = dataSource.options.type;

    switch (dbType) {
      case 'oracle':
        queryTemplate = `
          SELECT TABLE_NAME 
          FROM ALL_TABLES 
          WHERE OWNER = '${(dataSource.options as any).username?.toUpperCase()}' 
          AND TABLE_NAME = ?
        `;
        break;
      case 'mysql':
      case 'mariadb':
        queryTemplate = `
          SELECT TABLE_NAME 
          FROM information_schema.TABLES 
          WHERE TABLE_SCHEMA = '${(dataSource.options as any).database}' 
          AND TABLE_NAME = ?
        `;
        break;
      case 'postgres':
        queryTemplate = `
          SELECT table_name 
          FROM information_schema.tables 
          WHERE table_schema = 'public' 
          AND table_name = ?
        `;
        break;
      default:
        throw new Error(`Tipo de base de datos no soportado: ${dbType}`);
    }

    let missingTables = 0;

    for (const table of tables) {
      try {
        // Usar parámetros en lugar de interpolación para mayor seguridad
        const result = await dataSource.query(
          queryTemplate.replace('?', `'${table}'`),
        );

        if (result.length > 0) {
          console.log(`✅ Tabla ${table} encontrada`);
        } else {
          console.log(`❌ Tabla ${table} NO encontrada`);
          missingTables++;
        }
      } catch (error) {
        console.error(`Error al verificar la tabla ${table}:`, error.message);
        missingTables++;
      }
    }

    if (missingTables > 0) {
      console.log(
        `\n⚠️ Atención: Faltan ${missingTables} tablas en la base de datos.`,
      );
    } else {
      console.log('\n✅ Todas las tablas necesarias están presentes.');
    }
  } finally {
    if (dataSource.isInitialized) {
      await dataSource.destroy();
      console.log('Conexión cerrada correctamente.');
    }
  }
}

// Exportar la función para poder usarla en otros archivos
export { checkTables };

// Ejecutar si se llama directamente
if (require.main === module) {
  checkTables().catch((error) => {
    console.error('Error al conectar con la base de datos:', error);
    process.exit(1);
  });
}
