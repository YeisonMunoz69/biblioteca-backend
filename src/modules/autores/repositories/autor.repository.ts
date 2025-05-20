import { Injectable } from '@nestjs/common';
import { DataSource, Repository } from 'typeorm';
import { Autor } from '../entities/autor.entity';

@Injectable()
export class AutorRepository extends Repository<Autor> {
  constructor(private dataSource: DataSource) {
    super(Autor, dataSource.createEntityManager());
  }

  async findByNombre(nombre: string, apellido: string): Promise<Autor[]> {
    return this.find({
      where: {
        nombre: nombre,
        apellido: apellido,
      },
    });
  }

  async findByNacionalidad(nacionalidad: string): Promise<Autor[]> {
    return this.find({
      where: { nacionalidad: nacionalidad },
    });
  }

  async findWithLibros(): Promise<Autor[]> {
    return this.createQueryBuilder('autor')
      .leftJoinAndSelect('autor.libros', 'libro')
      .getMany();
  }
}
