import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MongooseModule } from '@nestjs/mongoose';
import { HistorialPrestamo } from './entities/historial-prestamo.entity';
import { HistorialPrestamoController } from './historial-prestamo.controller';
import { HistorialPrestamoService } from './historial-prestamo.service';
import { HistorialPrestamoRepository } from './repositories/historial-prestamo.repository';
import {
  HistorialPrestamoDocument,
  HistorialPrestamoSchema,
} from './schemas/historial-prestamo.schema';
import { HistorialPrestamoReadModel } from './read-models/historial-prestamo.read-model';
import { HistorialPrestamoSyncService } from './sync/historial-prestamo.sync.service';
import { EventBusModule } from '../../common/events/event-bus.module';
import { PrestamoRepository } from '../prestamos/repositories/prestamo.repository';
import { UsuarioRepository } from '../usuarios/repositories/usuario.repository';
import { EjemplarRepository } from '../ejemplares/repositories/ejemplar.repository';

@Module({
  imports: [
    TypeOrmModule.forFeature([HistorialPrestamo]),
    MongooseModule.forFeature([
      { name: HistorialPrestamoDocument.name, schema: HistorialPrestamoSchema },
    ]),
    EventBusModule,
  ],
  controllers: [HistorialPrestamoController],
  providers: [
    HistorialPrestamoService,
    HistorialPrestamoRepository,
    HistorialPrestamoReadModel,
    HistorialPrestamoSyncService,
    PrestamoRepository,
    UsuarioRepository,
    EjemplarRepository,
  ],
  exports: [
    HistorialPrestamoService,
    HistorialPrestamoRepository,
    HistorialPrestamoReadModel,
    HistorialPrestamoSyncService,
  ],
})
export class HistorialPrestamoModule {}
