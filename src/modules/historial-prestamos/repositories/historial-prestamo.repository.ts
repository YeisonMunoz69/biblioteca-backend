import { Injectable } from '@nestjs/common';
import { DataSource, Repository } from 'typeorm';
import { HistorialPrestamo } from '../entities/historial-prestamo.entity';

@Injectable()
export class HistorialPrestamoRepository extends Repository<HistorialPrestamo> {
  constructor(private dataSource: DataSource) {
    super(HistorialPrestamo, dataSource.createEntityManager());
  }

  async findByPrestamo(prestamoId: number): Promise<HistorialPrestamo[]> {
    return this.find({
      where: { prestamoId: prestamoId },
      order: { fechaCambio: 'DESC' },
    });
  }

  async findByUsuario(usuarioId: number): Promise<HistorialPrestamo[]> {
    return this.find({
      where: { usuarioId: usuarioId },
      order: { fechaCambio: 'DESC' },
    });
  }

  async findByEjemplar(ejemplarId: number): Promise<HistorialPrestamo[]> {
    return this.find({
      where: { ejemplarId: ejemplarId },
      order: { fechaCambio: 'DESC' },
    });
  }

  async findWithRelaciones(id: number): Promise<HistorialPrestamo> {
    return this.findOne({
      where: { id },
      relations: ['prestamo', 'usuario', 'ejemplar'],
    });
  }
}
