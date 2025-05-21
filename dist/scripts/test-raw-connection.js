"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const oracledb = require("oracledb");
const dotenv = require("dotenv");
dotenv.config();
async function testRawConnection() {
    let connection;
    try {
        connection = await oracledb.getConnection({
            user: process.env.ORACLE_USER || 'system',
            password: process.env.ORACLE_PASSWORD || 'oracle',
            connectString: process.env.ORACLE_CONNECTION_STRING || 'localhost:1521/XEPDB1',
        });
        console.log('Conexión exitosa a Oracle Database');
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
        for (const table of tables) {
            try {
                const result = await connection.execute(`SELECT * FROM ${table} WHERE ROWNUM <= 5`);
                console.log(`✅ Consulta exitosa a la tabla ${table}`);
                console.log(`   Columnas: ${result.metaData?.map((col) => col.name).join(', ')}`);
                console.log(`   Filas: ${result.rows?.length || 0}`);
            }
            catch (err) {
                console.error(`❌ Error al consultar tabla ${table}: ${err.message}`);
            }
        }
    }
    catch (err) {
        console.error('Error conectando a la base de datos:', err);
    }
    finally {
        if (connection) {
            try {
                await connection.close();
                console.log('Conexión cerrada correctamente');
            }
            catch (err) {
                console.error('Error al cerrar la conexión:', err);
            }
        }
    }
}
testRawConnection();
//# sourceMappingURL=test-raw-connection.js.map