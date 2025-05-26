import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MongooseModule } from '@nestjs/mongoose';
import { Autor } from './entities/autor.entity';
import { AutorController } from './autor.controller';
import { AutorService } from './autor.service';
import { AutorRepository } from './repositories/autor.repository';
import { AutorDocument, AutorSchema } from './schemas/autor.schema';
import { AutorReadModel } from './read-models/autor.read-model';
import { AutorSyncService } from './sync/autor.sync.service';
import { EventBusModule } from '../../common/events/event-bus.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([Autor]),
    MongooseModule.forFeature([
      { name: AutorDocument.name, schema: AutorSchema },
    ]),
    EventBusModule,
  ],
  controllers: [AutorController],
  providers: [AutorService, AutorRepository, AutorReadModel, AutorSyncService],
  exports: [AutorService, AutorRepository, AutorReadModel, AutorSyncService],
})
export class AutorModule {}
