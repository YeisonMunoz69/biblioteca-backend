import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import * as dotenv from 'dotenv';
import { DefaultNamingStrategy, NamingStrategyInterface } from 'typeorm';

dotenv.config();

// Crear una estrategia de nombres personalizada extendiendo la estrategia por defecto
class CustomNamingStrategy
  extends DefaultNamingStrategy
  implements NamingStrategyInterface
{
  tableName(className: string, customName: string): string {
    return customName ? customName : className;
  }

  columnName(
    propertyName: string,
    customName: string,
    embeddedPrefixes: string[],
  ): string {
    return customName ? customName : propertyName;
  }

  // Los demás métodos son heredados de DefaultNamingStrategy
}

export const databaseConfig: TypeOrmModuleOptions = {
  type: 'oracle',
  host: 'localhost',
  port: 1521,
  username: process.env.ORACLE_USER || 'system',
  password: process.env.ORACLE_PASSWORD || 'oracle',
  connectString:
    process.env.ORACLE_CONNECTION_STRING || 'localhost:1521/XEPDB1',
  synchronize: false,
  entities: [__dirname + '/../**/*.entity{.ts,.js}'],
  logging: process.env.NODE_ENV === 'development',
  // Añadir estas opciones:
  schema: process.env.ORACLE_USER || 'system', // Utilizar el esquema del usuario
  entityPrefix: '', // No añadir prefijo
  // Utilizar la estrategia de nombres personalizada
  namingStrategy: new CustomNamingStrategy(),
  // Configuración adicional para conexión
  extra: {
    poolTimeout: 10,
    connectTimeout: 10000,
  },
};
