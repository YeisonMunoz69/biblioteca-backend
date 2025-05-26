import { Injectable, NotFoundException } from '@nestjs/common';
import { Libro } from './entities/libro.entity';
import { LibroRepository } from './repositories/libro.repository';
import { CreateLibroDto } from './dto/create-libro.dto';
import { UpdateLibroDto } from './dto/update-libro.dto';
import { EventBusService } from '../../common/events/event-bus.service';
import { LibroReadModel } from './read-models/libro.read-model';
import { DataSource, In } from 'typeorm';
import { Autor } from '../autores/entities/autor.entity';
import { Categoria } from '../categorias/entities/categoria.entity';

@Injectable()
export class LibroService {
  constructor(
    private libroRepository: LibroRepository,
    private libroReadModel: LibroReadModel,
    private dataSource: DataSource,
    private eventBus: EventBusService,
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
          id: In(createLibroDto.autoresIds),
        });

        libroGuardado.autores = autores;
      }

      // Asociar categorías si se proporcionaron
      if (
        createLibroDto.categoriasIds &&
        createLibroDto.categoriasIds.length > 0
      ) {
        const categorias = await queryRunner.manager.findBy(Categoria, {
          id: In(createLibroDto.categoriasIds),
        });

        libroGuardado.categorias = categorias;
      }

      // Guardar las relaciones
      await queryRunner.manager.save(libroGuardado);

      // Confirmar la transacción
      await queryRunner.commitTransaction();

      // Publicar evento para sincronización con MongoDB
      await this.eventBus.publish({
        name: 'libro.created',
        data: { id: libroGuardado.id },
        timestamp: new Date(),
        aggregateId: libroGuardado.id,
      });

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

  async findAll(): Promise<any[]> {
    try {
      // Intentar leer desde MongoDB (más rápido)
      const librosMongoDb = await this.libroReadModel.findAll();
      if (librosMongoDb && librosMongoDb.length > 0) {
        return librosMongoDb;
      }
    } catch (error) {
      console.error('Error al leer de MongoDB, fallback a Oracle:', error);
    }

    // Fallback a Oracle si MongoDB falla o no tiene datos
    return this.libroRepository.find({
      relations: ['editorial', 'autores', 'categorias'],
    });
  }

  async findOne(id: number): Promise<any> {
    try {
      // Intentar leer desde MongoDB (más rápido)
      const libroMongoDb = await this.libroReadModel.findOne(id);
      if (libroMongoDb) {
        return libroMongoDb;
      }
    } catch (error) {
      console.error('Error al leer de MongoDB, fallback a Oracle:', error);
    }

    // Fallback a Oracle si MongoDB falla o no tiene datos
    const libro = await this.libroRepository.findWithRelaciones(id);
    if (!libro) {
      throw new NotFoundException(`No se encontró un libro con el ID ${id}`);
    }
    return libro;
  }

  async findByTitulo(titulo: string): Promise<any[]> {
    try {
      // Intentar leer desde MongoDB (búsqueda de texto más rápida)
      const librosMongoDb = await this.libroReadModel.findByTitulo(titulo);
      if (librosMongoDb && librosMongoDb.length > 0) {
        return librosMongoDb;
      }
    } catch (error) {
      console.error('Error al leer de MongoDB, fallback a Oracle:', error);
    }

    // Fallback a Oracle si MongoDB falla o no tiene datos
    return this.libroRepository.findByTitulo(titulo);
  }

  async findByISBN(isbn: string): Promise<any> {
    try {
      // Intentar leer desde MongoDB
      const libroMongoDb = await this.libroReadModel.findByISBN(isbn);
      if (libroMongoDb) {
        return libroMongoDb;
      }
    } catch (error) {
      console.error('Error al leer de MongoDB, fallback a Oracle:', error);
    }

    // Fallback a Oracle
    const libro = await this.libroRepository.findByISBN(isbn);
    if (!libro) {
      throw new NotFoundException(
        `No se encontró un libro con el ISBN ${isbn}`,
      );
    }
    return libro;
  }

  async findByIdioma(idioma: string): Promise<any[]> {
    try {
      // Intentar leer desde MongoDB
      const librosMongoDb = await this.libroReadModel.findByIdioma(idioma);
      if (librosMongoDb && librosMongoDb.length > 0) {
        return librosMongoDb;
      }
    } catch (error) {
      console.error('Error al leer de MongoDB, fallback a Oracle:', error);
    }

    // Fallback a Oracle
    return this.libroRepository.findByIdioma(idioma);
  }

  async findByAutor(autorId: number): Promise<any[]> {
    try {
      // Intentar leer desde MongoDB
      const librosMongoDb = await this.libroReadModel.findByAutor(autorId);
      if (librosMongoDb && librosMongoDb.length > 0) {
        return librosMongoDb;
      }
    } catch (error) {
      console.error('Error al leer de MongoDB, fallback a Oracle:', error);
    }

    // Fallback a Oracle
    return this.libroRepository.findByAutor(autorId);
  }

  async findByCategoria(categoriaId: number): Promise<any[]> {
    try {
      // Intentar leer desde MongoDB
      const librosMongoDb =
        await this.libroReadModel.findByCategoria(categoriaId);
      if (librosMongoDb && librosMongoDb.length > 0) {
        return librosMongoDb;
      }
    } catch (error) {
      console.error('Error al leer de MongoDB, fallback a Oracle:', error);
    }

    // Fallback a Oracle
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
          id: In(updateLibroDto.autoresIds),
        });

        libro.autores = autores;
        await queryRunner.manager.save(libro);
      }

      // Actualizar categorías si se proporcionaron
      if (updateLibroDto.categoriasIds) {
        const categorias = await queryRunner.manager.findBy(Categoria, {
          id: In(updateLibroDto.categoriasIds),
        });

        libro.categorias = categorias;
        await queryRunner.manager.save(libro);
      }

      // Confirmar la transacción
      await queryRunner.commitTransaction();

      // Publicar evento para sincronización con MongoDB
      await this.eventBus.publish({
        name: 'libro.updated',
        data: { id: libro.id },
        timestamp: new Date(),
        aggregateId: libro.id,
      });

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

    // Publicar evento para sincronización con MongoDB
    await this.eventBus.publish({
      name: 'libro.deleted',
      data: { id },
      timestamp: new Date(),
      aggregateId: id,
    });
  }

  // Métodos adicionales para búsquedas avanzadas
  async findLibrosConEjemplaresDisponibles(): Promise<any[]> {
    try {
      // Estas búsquedas complejas se delegan a MongoDB por rendimiento
      return this.libroReadModel.findLibrosConEjemplaresDisponibles();
    } catch (error) {
      console.error('Error al leer de MongoDB, fallback a Oracle:', error);

      // Implementación de fallback en Oracle (potencialmente más lenta)
      return this.libroRepository
        .createQueryBuilder('libro')
        .innerJoin('libro.ejemplares', 'ejemplar')
        .where('ejemplar.estado = :estado', { estado: 'disponible' })
        .leftJoinAndSelect('libro.editorial', 'editorial')
        .leftJoinAndSelect('libro.autores', 'autores')
        .leftJoinAndSelect('libro.categorias', 'categorias')
        .getMany();
    }
  }

  async findLibrosPopulares(): Promise<any[]> {
    try {
      // Esta es una consulta que sería compleja en Oracle pero fácil en MongoDB
      return this.libroReadModel.findLibrosPopulares();
    } catch (error) {
      console.error('Error al leer de MongoDB:', error);
      // No hay un fallback simple para esta consulta en Oracle
      return [];
    }
  }

  async searchLibros(query: string): Promise<any[]> {
    try {
      // Búsqueda de texto completo, mucho más eficiente en MongoDB
      return this.libroReadModel.search(query);
    } catch (error) {
      console.error('Error al leer de MongoDB, fallback a Oracle:', error);

      // Fallback a Oracle con una búsqueda menos potente
      return this.libroRepository
        .createQueryBuilder('libro')
        .where('LOWER(libro.titulo) LIKE LOWER(:query)', {
          query: `%${query}%`,
        })
        .orWhere('LOWER(libro.descripcion) LIKE LOWER(:query)', {
          query: `%${query}%`,
        })
        .leftJoinAndSelect('libro.editorial', 'editorial')
        .leftJoinAndSelect('libro.autores', 'autores')
        .leftJoinAndSelect('libro.categorias', 'categorias')
        .limit(20)
        .getMany();
    }
  }
}
