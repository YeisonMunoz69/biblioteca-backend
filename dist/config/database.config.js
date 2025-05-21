"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.databaseConfig = void 0;
const dotenv = require("dotenv");
const typeorm_1 = require("typeorm");
dotenv.config();
class CustomNamingStrategy extends typeorm_1.DefaultNamingStrategy {
    tableName(targetName, userSpecifiedName) {
        return userSpecifiedName ? userSpecifiedName : targetName;
    }
    columnName(propertyName, customName) {
        return customName ? customName : propertyName;
    }
}
exports.databaseConfig = {
    type: 'oracle',
    host: 'localhost',
    port: 1521,
    username: process.env.ORACLE_USER || 'system',
    password: process.env.ORACLE_PASSWORD || 'oracle',
    connectString: process.env.ORACLE_CONNECTION_STRING || 'localhost:1521/XEPDB1',
    synchronize: false,
    entities: [__dirname + '/../**/*.entity{.ts,.js}'],
    logging: process.env.NODE_ENV === 'development',
    entitySkipConstructor: true,
    namingStrategy: new CustomNamingStrategy(),
    extra: {
        poolTimeout: 10,
        connectTimeout: 10000,
    },
};
//# sourceMappingURL=database.config.js.map