import { Injectable } from '@nestjs/common';
import { DataSource, Repository } from 'typeorm';
import { Libro } from '../entities/libro.entity';

@Injectable()
export class LibroRepository extends Repository<Libro> {
  constructor(private dataSource: DataSource) {
    super(Libro, dataSource.createEntityManager());
  }

  async findByTitulo(titulo: string): Promise<Libro[]> {
    return this.createQueryBuilder('libro')
      .where('LOWER(libro.titulo) LIKE LOWER(:titulo)', {
        titulo: `%${titulo}%`,
      })
      .getMany();
  }

  async findByISBN(isbn: string): Promise<Libro> {
    return this.findOne({
      where: { isbn: isbn },
    });
  }

  async findByIdioma(idioma: string): Promise<Libro[]> {
    return this.createQueryBuilder('libro')
      .where('LOWER(libro.idioma) LIKE LOWER(:idioma)', {
        idioma: `%${idioma}%`,
      })
      .getMany();
  }

  async findByAutor(autorId: number): Promise<Libro[]> {
    return this.createQueryBuilder('libro')
      .innerJoin('libro.autores', 'autor')
      .where('autor.id = :autorId', { autorId })
      .getMany();
  }

  async findByCategoria(categoriaId: number): Promise<Libro[]> {
    return this.createQueryBuilder('libro')
      .innerJoin('libro.categorias', 'categoria')
      .leftJoinAndSelect('libro.editorial', 'editorial')
      .leftJoinAndSelect('libro.autores', 'autores')
      .leftJoinAndSelect('libro.categorias', 'categorias')
      .leftJoinAndSelect('libro.ejemplares', 'ejemplares')
      .where('categoria.id = :categoriaId', { categoriaId })
      .getMany();
  }

  async findByEditorial(editorialId: number): Promise<Libro[]> {
    return this.find({
      where: { editorialId: editorialId },
    });
  }

  async findWithRelaciones(id: number): Promise<Libro> {
    return this.findOne({
      where: { id },
      relations: ['editorial', 'autores', 'categorias', 'ejemplares'],
    });
  }
}
// Este componente es un repositorio para la entidad Libro.
// Proporciona métodos para interactuar con la base de datos y realizar consultas específicas relacionadas con los libros.
// Los métodos incluyen:
// - findByTitulo: Busca libros por su título (case insensitive).
// - findByISBN: Busca un libro por su ISBN.
// - findByAutor: Busca libros por el ID de su autor.
// - findByCategoria: Busca libros por el ID de su categoría.
// - findByEditorial: Busca libros por el ID de su editorial.
// - findWithRelaciones: Busca un libro por su ID y carga relaciones con otras entidades (editorial, autores, categorías y ejemplares).
