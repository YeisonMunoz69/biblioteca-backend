// src/config/redis.config.ts
import { registerAs } from '@nestjs/config';
import { RedisModuleOptions } from '@nestjs-modules/ioredis';
import * as dotenv from 'dotenv';

dotenv.config();

// La estructura correcta para @nestjs-modules/ioredis
export const redisConfig = registerAs(
  'redis',
  (): RedisModuleOptions => ({
    type: 'single',
    url: `redis://${process.env.REDIS_HOST || 'localhost'}:${process.env.REDIS_PORT || '6379'}`,
  }),
);
