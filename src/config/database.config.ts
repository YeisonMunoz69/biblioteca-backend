import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import * as dotenv from 'dotenv';

dotenv.config();

export const databaseConfig: TypeOrmModuleOptions = {
  type: 'oracle',
  host: process.env.ORACLE_HOST || 'localhost',
  port: parseInt(process.env.ORACLE_PORT) || 1521,
  username: process.env.ORACLE_USER || 'system',
  password: process.env.ORACLE_PASSWORD || 'oracle',
  connectString:
    process.env.ORACLE_CONNECTION_STRING || 'localhost:1521/XEPDB1',
  synchronize: false, // Importante: false porque la base de datos ya existe
  entities: [__dirname + '/../**/*.entity{.ts,.js}'],
  logging: process.env.NODE_ENV === 'development',
};
