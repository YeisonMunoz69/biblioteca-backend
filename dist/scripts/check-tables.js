"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.checkTables = checkTables;
const typeorm_1 = require("typeorm");
const database_config_1 = require("../config/database.config");
async function checkTables() {
    const dataSourceOptions = {
        ...database_config_1.databaseConfig,
        name: 'checkConnection',
        type: database_config_1.databaseConfig.type || 'mysql',
    };
    const dataSource = new typeorm_1.DataSource(dataSourceOptions);
    if (!dataSource.isInitialized) {
        await dataSource.initialize();
    }
    try {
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
        let queryTemplate;
        const dbType = dataSource.options.type;
        switch (dbType) {
            case 'oracle':
                queryTemplate = `
          SELECT TABLE_NAME 
          FROM ALL_TABLES 
          WHERE OWNER = '${dataSource.options.username?.toUpperCase()}' 
          AND TABLE_NAME = ?
        `;
                break;
            case 'mysql':
            case 'mariadb':
                queryTemplate = `
          SELECT TABLE_NAME 
          FROM information_schema.TABLES 
          WHERE TABLE_SCHEMA = '${dataSource.options.database}' 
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
                const result = await dataSource.query(queryTemplate.replace('?', `'${table}'`));
                if (result.length > 0) {
                    console.log(`✅ Tabla ${table} encontrada`);
                }
                else {
                    console.log(`❌ Tabla ${table} NO encontrada`);
                    missingTables++;
                }
            }
            catch (error) {
                console.error(`Error al verificar la tabla ${table}:`, error.message);
                missingTables++;
            }
        }
        if (missingTables > 0) {
            console.log(`\n⚠️ Atención: Faltan ${missingTables} tablas en la base de datos.`);
        }
        else {
            console.log('\n✅ Todas las tablas necesarias están presentes.');
        }
    }
    finally {
        if (dataSource.isInitialized) {
            await dataSource.destroy();
            console.log('Conexión cerrada correctamente.');
        }
    }
}
if (require.main === module) {
    checkTables().catch((error) => {
        console.error('Error al conectar con la base de datos:', error);
        process.exit(1);
    });
}
//# sourceMappingURL=check-tables.js.map