import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { HistorialPrestamo } from './entities/historial-prestamo.entity';
import { HistorialPrestamoController } from './historial-prestamo.controller';
import { HistorialPrestamoService } from './historial-prestamo.service';
import { HistorialPrestamoRepository } from './repositories/historial-prestamo.repository';

@Module({
  imports: [TypeOrmModule.forFeature([HistorialPrestamo])],
  controllers: [HistorialPrestamoController],
  providers: [HistorialPrestamoService, HistorialPrestamoRepository],
  exports: [HistorialPrestamoService, HistorialPrestamoRepository],
})
export class HistorialPrestamoModule {}
