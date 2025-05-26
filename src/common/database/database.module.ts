import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { OracleModule } from './oracle.module';
import { MongodbModule } from './mongodb.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    OracleModule,
    MongodbModule,
  ],
  exports: [OracleModule, MongodbModule],
})
export class DatabaseModule {}
