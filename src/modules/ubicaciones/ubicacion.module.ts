import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MongooseModule } from '@nestjs/mongoose';
import { Ubicacion } from './entities/ubicacion.entity';
import { UbicacionController } from './ubicacion.controller';
import { UbicacionService } from './ubicacion.service';
import { UbicacionRepository } from './repositories/ubicacion.repository';
import { UbicacionDocument, UbicacionSchema } from './schemas/ubicacion.schema';
import { UbicacionReadModel } from './read-models/ubicacion.read-model';
import { UbicacionSyncService } from './sync/ubicacion.sync.service';
import { EventBusModule } from '../../common/events/event-bus.module';
import { EjemplarRepository } from '../ejemplares/repositories/ejemplar.repository';

@Module({
  imports: [
    TypeOrmModule.forFeature([Ubicacion]),
    MongooseModule.forFeature([
      { name: UbicacionDocument.name, schema: UbicacionSchema },
    ]),
    EventBusModule,
  ],
  controllers: [UbicacionController],
  providers: [
    UbicacionService,
    UbicacionRepository,
    UbicacionReadModel,
    UbicacionSyncService,
    EjemplarRepository,
  ],
  exports: [
    UbicacionService,
    UbicacionRepository,
    UbicacionReadModel,
    UbicacionSyncService,
  ],
})
export class UbicacionModule {}
