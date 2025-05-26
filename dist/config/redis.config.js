"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.redisConfig = void 0;
const config_1 = require("@nestjs/config");
const dotenv = require("dotenv");
dotenv.config();
exports.redisConfig = (0, config_1.registerAs)('redis', () => ({
    type: 'single',
    url: `redis://${process.env.REDIS_HOST || 'localhost'}:${process.env.REDIS_PORT || '6379'}`,
}));
//# sourceMappingURL=redis.config.js.map