import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MongooseModule } from '@nestjs/mongoose';
import { Ejemplar } from './entities/ejemplar.entity';
import { EjemplarController } from './ejemplar.controller';
import { EjemplarService } from './ejemplar.service';
import { EjemplarRepository } from './repositories/ejemplar.repository';
import { EjemplarDocument, EjemplarSchema } from './schemas/ejemplar.schema';
import { EjemplarReadModel } from './read-models/ejemplar.read-model';
import { EjemplarSyncService } from './sync/ejemplar.sync.service';
import { EventBusModule } from '../../common/events/event-bus.module';
import { PrestamoRepository } from '../prestamos/repositories/prestamo.repository';

@Module({
  imports: [
    TypeOrmModule.forFeature([Ejemplar]),
    MongooseModule.forFeature([
      { name: EjemplarDocument.name, schema: EjemplarSchema },
    ]),
    EventBusModule,
  ],
  controllers: [EjemplarController],
  providers: [
    EjemplarService,
    EjemplarRepository,
    EjemplarReadModel,
    EjemplarSyncService,
    PrestamoRepository,
  ],
  exports: [
    EjemplarService,
    EjemplarRepository,
    EjemplarReadModel,
    EjemplarSyncService,
  ],
})
export class EjemplarModule {}
