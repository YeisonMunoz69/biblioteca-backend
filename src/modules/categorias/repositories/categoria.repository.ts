import { Injectable } from '@nestjs/common';
import { DataSource, Repository } from 'typeorm';
import { Categoria } from '../entities/categoria.entity';

@Injectable()
export class CategoriaRepository extends Repository<Categoria> {
  constructor(private dataSource: DataSource) {
    super(Categoria, dataSource.createEntityManager());
  }

  async findByNombre(nombre: string): Promise<Categoria[]> {
    return this.createQueryBuilder('categoria')
      .where('LOWER(categoria.nombre) LIKE LOWER(:nombre)', {
        nombre: `%${nombre}%`,
      })
      .getMany();
  }

  async findSubcategorias(categoriaId: number): Promise<Categoria[]> {
    return this.find({
      where: { categoriaPadreId: categoriaId },
    });
  }

  async findCategoriasPrincipales(): Promise<Categoria[]> {
    return this.find({
      where: { categoriaPadreId: null },
    });
  }

  async findWithJerarquia(): Promise<Categoria[]> {
    return this.createQueryBuilder('categoria')
      .leftJoinAndSelect('categoria.subcategorias', 'subcategoria')
      .where('categoria.categoriaPadreId IS NULL')
      .getMany();
  }
}
