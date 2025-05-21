import { Injectable, NotFoundException } from '@nestjs/common';
import { Libro } from './entities/libro.entity';
import { LibroRepository } from './repositories/libro.repository';
import { CreateLibroDto } from './dto/create-libro.dto';
import { UpdateLibroDto } from './dto/update-libro.dto';
import { Autor } from './../autores/entities/autor.entity';
import { Categoria } from './../categorias/entities/categoria.entity';
import { DataSource, In } from 'typeorm'; // Importamos In desde typeorm

@Injectable()
export class LibroService {
  constructor(
    private libroRepository: LibroRepository,
    private dataSource: DataSource,
  ) {}

  async create(createLibroDto: CreateLibroDto): Promise<Libro> {
    // Iniciar transacción para manejar relaciones
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      // Crear el libro
      const libro = this.libroRepository.create({
        titulo: createLibroDto.titulo,
        isbn: createLibroDto.isbn,
        anioPublicacion: createLibroDto.anioPublicacion,
        editorialId: createLibroDto.editorialId,
        idioma: createLibroDto.idioma,
        descripcion: createLibroDto.descripcion,
      });

      // Guardar el libro
      const libroGuardado = await queryRunner.manager.save(libro);

      // Asociar autores si se proporcionaron
      if (createLibroDto.autoresIds && createLibroDto.autoresIds.length > 0) {
        const autores = await queryRunner.manager.findBy(Autor, {
          id: In(createLibroDto.autoresIds), // Usamos In para buscar múltiples IDs
        });

        libroGuardado.autores = autores;
      }

      // Asociar categorías si se proporcionaron
      if (
        createLibroDto.categoriasIds &&
        createLibroDto.categoriasIds.length > 0
      ) {
        const categorias = await queryRunner.manager.findBy(Categoria, {
          id: In(createLibroDto.categoriasIds), // Usamos In para buscar múltiples IDs
        });

        libroGuardado.categorias = categorias;
      }

      // Guardar las relaciones
      await queryRunner.manager.save(libroGuardado);

      // Confirmar la transacción
      await queryRunner.commitTransaction();

      return libroGuardado;
    } catch (error) {
      // Revertir la transacción en caso de error
      await queryRunner.rollbackTransaction();
      throw error;
    } finally {
      // Liberar el queryRunner
      await queryRunner.release();
    }
  }

  async findAll(): Promise<Libro[]> {
    return this.libroRepository.find({
      relations: ['editorial', 'autores', 'categorias'],
    });
  }

  async findOne(id: number): Promise<Libro> {
    const libro = await this.libroRepository.findWithRelaciones(id);
    if (!libro) {
      throw new NotFoundException(`No se encontró un libro con el ID ${id}`);
    }
    return libro;
  }

  async findByTitulo(titulo: string): Promise<Libro[]> {
    return this.libroRepository.findByTitulo(titulo);
  }

  async findByISBN(isbn: string): Promise<Libro> {
    const libro = await this.libroRepository.findByISBN(isbn);
    if (!libro) {
      throw new NotFoundException(
        `No se encontró un libro con el ISBN ${isbn}`,
      );
    }
    return libro;
  }

  async findByIdioma(idioma: string): Promise<Libro[]> {
    return this.libroRepository.findByIdioma(idioma);
  }

  async findByAutor(autorId: number): Promise<Libro[]> {
    return this.libroRepository.findByAutor(autorId);
  }

  async findByCategoria(categoriaId: number): Promise<Libro[]> {
    return this.libroRepository.findByCategoria(categoriaId);
  }

  async update(id: number, updateLibroDto: UpdateLibroDto): Promise<Libro> {
    // Iniciar transacción para manejar relaciones
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      // Buscar el libro
      const libro = await this.findOne(id);

      // Actualizar propiedades básicas
      if (updateLibroDto.titulo !== undefined)
        libro.titulo = updateLibroDto.titulo;
      if (updateLibroDto.isbn !== undefined) libro.isbn = updateLibroDto.isbn;
      if (updateLibroDto.anioPublicacion !== undefined)
        libro.anioPublicacion = updateLibroDto.anioPublicacion;
      if (updateLibroDto.editorialId !== undefined)
        libro.editorialId = updateLibroDto.editorialId;
      if (updateLibroDto.idioma !== undefined)
        libro.idioma = updateLibroDto.idioma;
      if (updateLibroDto.descripcion !== undefined)
        libro.descripcion = updateLibroDto.descripcion;

      // Guardar cambios básicos
      await queryRunner.manager.save(libro);

      // Actualizar autores si se proporcionaron
      if (updateLibroDto.autoresIds) {
        const autores = await queryRunner.manager.findBy(Autor, {
          id: In(updateLibroDto.autoresIds), // Usamos In para buscar múltiples IDs
        });

        libro.autores = autores;
        await queryRunner.manager.save(libro);
      }

      // Actualizar categorías si se proporcionaron
      if (updateLibroDto.categoriasIds) {
        const categorias = await queryRunner.manager.findBy(Categoria, {
          id: In(updateLibroDto.categoriasIds), // Usamos In para buscar múltiples IDs
        });

        libro.categorias = categorias;
        await queryRunner.manager.save(libro);
      }

      // Confirmar la transacción
      await queryRunner.commitTransaction();

      return libro;
    } catch (error) {
      // Revertir la transacción en caso de error
      await queryRunner.rollbackTransaction();
      throw error;
    } finally {
      // Liberar el queryRunner
      await queryRunner.release();
    }
  }

  async remove(id: number): Promise<void> {
    const libro = await this.findOne(id);
    await this.libroRepository.remove(libro);
  }
}
