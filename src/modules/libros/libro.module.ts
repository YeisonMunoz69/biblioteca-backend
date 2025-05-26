import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MongooseModule } from '@nestjs/mongoose';
import { Libro } from './entities/libro.entity';
import { LibroController } from './libro.controller';
import { LibroService } from './libro.service';
import { LibroRepository } from './repositories/libro.repository';
import { LibroDocument, LibroSchema } from './schemas/libro.schema';
import { LibroReadModel } from './read-models/libro.read-model';
import { LibroSyncService } from './sync/libro.sync.service';
import { EventBusModule } from '../../common/events/event-bus.module';
import { EjemplarRepository } from '../ejemplares/repositories/ejemplar.repository';
import { PrestamoRepository } from '../prestamos/repositories/prestamo.repository';

@Module({
  imports: [
    TypeOrmModule.forFeature([Libro]),
    MongooseModule.forFeature([
      { name: LibroDocument.name, schema: LibroSchema },
    ]),
    EventBusModule,
  ],
  controllers: [LibroController],
  providers: [
    LibroService,
    LibroRepository,
    LibroReadModel,
    LibroSyncService,
    EjemplarRepository,
    PrestamoRepository,
  ],
  exports: [LibroService, LibroRepository, LibroReadModel, LibroSyncService],
})
export class LibroModule {}
