"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.mongodbConfig = void 0;
const config_1 = require("@nestjs/config");
const dotenv = require("dotenv");
dotenv.config();
exports.mongodbConfig = (0, config_1.registerAs)('mongodb', () => {
    const needsAuth = process.env.MONGODB_AUTH === 'true';
    return {
        uri: needsAuth
            ? process.env.MONGODB_URI ||
                'mongodb://admin:mongodb@localhost:27017/biblioteca'
            : 'mongodb://localhost:27017/biblioteca',
        dbName: 'biblioteca',
        ...(needsAuth ? { authSource: 'admin' } : {}),
    };
});
//# sourceMappingURL=mongodb.config.js.map