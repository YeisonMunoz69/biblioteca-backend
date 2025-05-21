import { Injectable, NotFoundException } from '@nestjs/common';
import { HistorialPrestamo } from './entities/historial-prestamo.entity';
import { HistorialPrestamoRepository } from './repositories/historial-prestamo.repository';
import { HistorialPrestamoFilterDto } from './dto/historial-prestamo-filter.dto';
import { Between } from 'typeorm';

@Injectable()
export class HistorialPrestamoService {
  constructor(private historialRepository: HistorialPrestamoRepository) {}

  async findAll(): Promise<HistorialPrestamo[]> {
    return this.historialRepository.find({
      order: { fechaCambio: 'DESC' },
      relations: ['prestamo', 'usuario', 'ejemplar'],
    });
  }

  async findOne(id: number): Promise<HistorialPrestamo> {
    const historial = await this.historialRepository.findWithRelaciones(id);
    if (!historial) {
      throw new NotFoundException(
        `No se encontró un registro de historial con el ID ${id}`,
      );
    }
    return historial;
  }

  async findByPrestamo(prestamoId: number): Promise<HistorialPrestamo[]> {
    return this.historialRepository.findByPrestamo(prestamoId);
  }

  async findByUsuario(usuarioId: number): Promise<HistorialPrestamo[]> {
    return this.historialRepository.findByUsuario(usuarioId);
  }

  async findByEjemplar(ejemplarId: number): Promise<HistorialPrestamo[]> {
    return this.historialRepository.findByEjemplar(ejemplarId);
  }

  async findWithFilters(
    filterDto: HistorialPrestamoFilterDto,
  ): Promise<HistorialPrestamo[]> {
    const { prestamoId, usuarioId, ejemplarId, fechaDesde, fechaHasta } =
      filterDto;

    // Construir el objeto de condiciones para la consulta
    const where: any = {};

    if (prestamoId) {
      where.prestamoId = prestamoId;
    }

    if (usuarioId) {
      where.usuarioId = usuarioId;
    }

    if (ejemplarId) {
      where.ejemplarId = ejemplarId;
    }

    // Filtrar por rango de fechas si se proporcionan
    if (fechaDesde && fechaHasta) {
      where.fechaCambio = Between(new Date(fechaDesde), new Date(fechaHasta));
    } else if (fechaDesde) {
      where.fechaCambio = Between(new Date(fechaDesde), new Date());
    }

    return this.historialRepository.find({
      where,
      order: { fechaCambio: 'DESC' },
      relations: ['prestamo', 'usuario', 'ejemplar'],
    });
  }
}
