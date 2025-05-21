import { Injectable } from '@nestjs/common';
import { DataSource, Repository } from 'typeorm';
import { Ejemplar } from '../entities/ejemplar.entity';

@Injectable()
export class EjemplarRepository extends Repository<Ejemplar> {
  constructor(private dataSource: DataSource) {
    super(Ejemplar, dataSource.createEntityManager());
  }

  async findByLibro(libroId: number): Promise<Ejemplar[]> {
    return this.find({
      where: { libroId: libroId },
      relations: ['ubicacion', 'libro'],
    });
  }

  async findByEstado(estado: string): Promise<Ejemplar[]> {
    return this.find({
      where: { estado: estado },
    });
  }

  async findDisponiblesByLibro(libroId: number): Promise<Ejemplar[]> {
    return this.find({
      where: {
        libroId: libroId,
        estado: 'disponible',
      },
    });
  }

  async findByUbicacion(ubicacionId: number): Promise<Ejemplar[]> {
    return this.find({
      where: { ubicacionId: ubicacionId },
    });
  }

  async findWithRelaciones(id: number): Promise<Ejemplar> {
    return this.findOne({
      where: { id },
      relations: ['libro', 'ubicacion'],
    });
  }
}
