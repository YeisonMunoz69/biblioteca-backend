import { registerAs } from '@nestjs/config';
import { MongooseModuleOptions } from '@nestjs/mongoose';
import * as dotenv from 'dotenv';

dotenv.config();

export const mongodbConfig = registerAs(
  'mongodb',
  (): MongooseModuleOptions => {
    // Determinar si se necesita autenticación
    const needsAuth = process.env.MONGODB_AUTH === 'true';

    return {
      uri: needsAuth
        ? process.env.MONGODB_URI ||
          'mongodb://admin:mongodb@localhost:27017/biblioteca'
        : 'mongodb://localhost:27017/biblioteca',
      dbName: 'biblioteca',
      ...(needsAuth ? { authSource: 'admin' } : {}),
    };
  },
);
