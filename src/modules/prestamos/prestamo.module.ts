import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MongooseModule } from '@nestjs/mongoose';
import { Prestamo } from './entities/prestamo.entity';
import { PrestamoController } from './prestamo.controller';
import { PrestamoService } from './prestamo.service';
import { PrestamoRepository } from './repositories/prestamo.repository';
import { EjemplarRepository } from '../ejemplares/repositories/ejemplar.repository';
import { EjemplarModule } from '../ejemplares/ejemplar.module';
import { UsuarioRepository } from '../usuarios/repositories/usuario.repository';
import { EventBusModule } from '../../common/events/event-bus.module';
import { PrestamoDocument, PrestamoSchema } from './schemas/prestamo.schema';
import { PrestamoReadModel } from './read-models/prestamo.read-model';
import { PrestamoSyncService } from './sync/prestamo.sync.service';
import { HistorialPrestamoRepository } from '../historial-prestamos/repositories/historial-prestamo.repository';

@Module({
  imports: [
    TypeOrmModule.forFeature([Prestamo]),
    MongooseModule.forFeature([
      { name: PrestamoDocument.name, schema: PrestamoSchema },
    ]),
    EjemplarModule,
    EventBusModule,
  ],
  controllers: [PrestamoController],
  providers: [
    PrestamoService,
    PrestamoRepository,
    EjemplarRepository,
    UsuarioRepository,
    PrestamoReadModel,
    PrestamoSyncService,
    HistorialPrestamoRepository,
  ],
  exports: [
    PrestamoService,
    PrestamoRepository,
    PrestamoReadModel,
    PrestamoSyncService,
  ],
})
export class PrestamoModule {}
