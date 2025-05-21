"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.databaseConfig = void 0;
const dotenv = require("dotenv");
dotenv.config();
exports.databaseConfig = {
    type: 'oracle',
    host: process.env.ORACLE_HOST || 'localhost',
    port: parseInt(process.env.ORACLE_PORT) || 1521,
    username: process.env.ORACLE_USER || 'system',
    password: process.env.ORACLE_PASSWORD || 'oracle',
    connectString: process.env.ORACLE_CONNECTION_STRING || 'localhost:1521/XEPDB1',
    synchronize: false,
    entities: [__dirname + '/../**/*.entity{.ts,.js}'],
    logging: process.env.NODE_ENV === 'development',
};
//# sourceMappingURL=database.config.js.map