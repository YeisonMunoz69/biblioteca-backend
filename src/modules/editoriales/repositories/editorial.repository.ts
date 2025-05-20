import { Injectable } from '@nestjs/common';
import { DataSource, Repository } from 'typeorm';
import { Editorial } from '../entities/editorial.entity';

@Injectable()
export class EditorialRepository extends Repository<Editorial> {
  constructor(private dataSource: DataSource) {
    super(Editorial, dataSource.createEntityManager());
  }

  async findByNombre(nombre: string): Promise<Editorial[]> {
    return this.find({
      where: { nombre: nombre },
    });
  }

  async findByPais(pais: string): Promise<Editorial[]> {
    return this.find({
      where: { pais: pais },
    });
  }

  async findWithLibros(): Promise<Editorial[]> {
    return this.find({
      relations: ['libros'],
    });
  }
}
