import { Injectable } from '@nestjs/common';
import { DataSource, Repository } from 'typeorm';
import { Prestamo } from '../entities/prestamo.entity';

@Injectable()
export class PrestamoRepository extends Repository<Prestamo> {
  constructor(private dataSource: DataSource) {
    super(Prestamo, dataSource.createEntityManager());
  }

  async findByUsuario(usuarioId: number): Promise<Prestamo[]> {
    return this.find({
      where: { usuarioId: usuarioId },
      relations: ['ejemplar', 'ejemplar.libro'],
    });
  }

  async findByEjemplar(ejemplarId: number): Promise<Prestamo[]> {
    return this.find({
      where: { ejemplarId: ejemplarId },
      relations: ['usuario'],
    });
  }

  async findByEstado(estado: string): Promise<Prestamo[]> {
    return this.find({
      where: { estado: estado },
    });
  }

  async findPrestamosActivos(): Promise<Prestamo[]> {
    return this.find({
      where: { estado: 'activo' },
    });
  }

  async findPrestamosAtrasados(): Promise<Prestamo[]> {
    return this.find({
      where: { estado: 'atrasado' },
    });
  }

  async findWithRelaciones(id: number): Promise<Prestamo> {
    return this.findOne({
      where: { id },
      relations: ['usuario', 'ejemplar', 'ejemplar.libro'],
    });
  }

  async contarPrestamosActivosPorUsuario(usuarioId: number): Promise<number> {
    return this.count({
      where: {
        usuarioId: usuarioId,
        estado: 'activo',
      },
    });
  }

  async findPrestamosActivosByUsuario(usuarioId: number): Promise<Prestamo[]> {
    return this.find({
      where: {
        usuarioId: usuarioId,
        estado: 'activo',
      },
      relations: ['ejemplar', 'ejemplar.libro'],
    });
  }

  async findPrestamosAtrasadosByUsuario(
    usuarioId: number,
  ): Promise<Prestamo[]> {
    return this.find({
      where: {
        usuarioId: usuarioId,
        estado: 'atrasado',
      },
      relations: ['ejemplar', 'ejemplar.libro'],
    });
  }
}
