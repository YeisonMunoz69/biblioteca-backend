import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import * as dotenv from 'dotenv';
import { DefaultNamingStrategy, NamingStrategyInterface } from 'typeorm';

dotenv.config();

// Definir una estrategia de nombres completa basada en DefaultNamingStrategy
class CustomNamingStrategy
  extends DefaultNamingStrategy
  implements NamingStrategyInterface
{
  tableName(targetName: string, userSpecifiedName: string): string {
    return userSpecifiedName ? userSpecifiedName : targetName;
  }

  columnName(propertyName: string, customName: string): string {
    return customName ? customName : propertyName;
  }
}

export const databaseConfig: TypeOrmModuleOptions = {
  type: 'oracle',
  //host: 'localhost',
  //port: 1521,
  username: process.env.ORACLE_USER || 'system',
  password: process.env.ORACLE_PASSWORD || 'oracle',
  connectString:
    process.env.ORACLE_CONNECTION_STRING || 'localhost:1521/XEPDB1',
  synchronize: false,
  entities: [__dirname + '/../**/*.entity{.ts,.js}'],
  logging: process.env.NODE_ENV === 'development',

  // Importante: NO usar 'schema' si las tablas están directamente en el esquema del usuario
  // schema: process.env.ORACLE_USER || 'system',

  // Configuración crítica para Oracle
  entitySkipConstructor: true,
  // Usar la estrategia de nombres personalizada que extiende de la estrategia predeterminada
  namingStrategy: new CustomNamingStrategy(),
  extra: {
    // Ajustar la configuración de Oracle
    poolTimeout: 10,
    connectTimeout: 10000,
  },
};
