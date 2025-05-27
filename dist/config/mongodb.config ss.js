"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.mongodbConfig = void 0;
const config_1 = require("@nestjs/config");
const dotenv = require("dotenv");
dotenv.config();
exports.mongodbConfig = (0, config_1.registerAs)('mongodb', () => {
    const uri = process.env.MONGODB_URI ||
        'mongodb://admin:mongodb@mongodb:27017/biblioteca';
    console.log('MongoDB Connection URI:', uri);
    return {
        uri,
        dbName: 'biblioteca',
        authSource: 'admin',
    };
});
//# sourceMappingURL=mongodb.config%20ss.js.map