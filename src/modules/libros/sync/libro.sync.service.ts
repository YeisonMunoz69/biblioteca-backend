import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { EventBusService } from '../../../common/events/event-bus.service';
import { LibroRepository } from '../repositories/libro.repository';
import { LibroDocument } from '../schemas/libro.schema';
import { EjemplarRepository } from '../../ejemplares/repositories/ejemplar.repository';
import { PrestamoRepository } from '../../prestamos/repositories/prestamo.repository';

@Injectable()
export class LibroSyncService implements OnModuleInit {
  constructor(
    private readonly eventBus: EventBusService,
    private readonly libroRepository: LibroRepository,
    private readonly ejemplarRepository: EjemplarRepository,
    private readonly prestamoRepository: PrestamoRepository,
    @InjectModel(LibroDocument.name)
    private libroModel: Model<LibroDocument>,
  ) {}

  onModuleInit() {
    // Suscribirse a eventos de libro
    this.eventBus.subscribe('libro.created', (data) =>
      this.handleLibroCreated(data),
    );
    this.eventBus.subscribe('libro.updated', (data) =>
      this.handleLibroUpdated(data),
    );
    this.eventBus.subscribe('libro.deleted', (data) =>
      this.handleLibroDeleted(data),
    );

    // Suscribirse a eventos de ejemplar que afectan a los libros
    this.eventBus.subscribe('ejemplar.created', (data) =>
      this.handleEjemplarCreated(data),
    );
    this.eventBus.subscribe('ejemplar.updated', (data) =>
      this.handleEjemplarUpdated(data),
    );
    this.eventBus.subscribe('ejemplar.deleted', (data) =>
      this.handleEjemplarDeleted(data),
    );

    // Suscribirse a eventos de préstamo para estadísticas
    this.eventBus.subscribe('prestamo.created', (data) =>
      this.handlePrestamoCreated(data),
    );
    this.eventBus.subscribe('prestamo.devuelto', (data) =>
      this.handlePrestamoDevuelto(data),
    );

    // Iniciar sincronización completa
    this.syncAll();
  }

  async syncAll() {
    try {
      console.log('Iniciando sincronización completa de libros...');

      // Obtener todos los libros de Oracle con sus relaciones
      const libros = await this.libroRepository.find({
        relations: [
          'editorial',
          'autores',
          'categorias',
          'ejemplares',
          'ejemplares.ubicacion',
        ],
      });

      // Sincronizar cada libro
      for (const libro of libros) {
        await this.syncLibro(libro);
      }

      console.log(`Sincronización completa: ${libros.length} libros`);
    } catch (error) {
      console.error('Error en sincronización completa de libros:', error);
    }
  }

  async syncLibro(libro: any) {
    try {
      if (!libro) return false;

      // Contar ejemplares por estado
      const ejemplaresDisponibles =
        libro.ejemplares?.filter((e) => e.estado === 'disponible').length || 0;
      const ejemplaresPrestados =
        libro.ejemplares?.filter((e) => e.estado === 'prestado').length || 0;
      const ejemplaresEnReparacion =
        libro.ejemplares?.filter((e) => e.estado === 'en reparación').length ||
        0;

      // Obtener estadísticas de préstamos
      let vecesPrestado = 0;
      let ultimoPrestamo = null;

      if (libro.ejemplares && libro.ejemplares.length > 0) {
        // Calcular estadísticas basadas en los ejemplares y préstamos
        const ejemplaresIds = libro.ejemplares.map((e) => e.id);

        // Obtener préstamos relacionados con los ejemplares de este libro
        const prestamos = await this.prestamoRepository
          .createQueryBuilder('prestamo')
          .where('prestamo.ejemplarId IN (:...ejemplaresIds)', {
            ejemplaresIds,
          })
          .orderBy('prestamo.fechaPrestamo', 'DESC')
          .getMany();

        vecesPrestado = prestamos.length;

        if (prestamos.length > 0) {
          ultimoPrestamo = prestamos[0].fechaPrestamo;
        }
      }

      // Mapear ejemplares para guardar en MongoDB
      const ejemplaresMapped =
        libro.ejemplares?.map((ejemplar) => ({
          id: ejemplar.id,
          estado: ejemplar.estado,
          ubicacion: ejemplar.ubicacion
            ? {
                id: ejemplar.ubicacion.id,
                edificio: ejemplar.ubicacion.edificio,
                piso: ejemplar.ubicacion.piso,
                seccion: ejemplar.ubicacion.seccion,
                estanteria: ejemplar.ubicacion.estanteria,
              }
            : undefined,
        })) || [];

      // Crear o actualizar documento en MongoDB
      await this.libroModel.findOneAndUpdate(
        { id: libro.id },
        {
          id: libro.id,
          titulo: libro.titulo,
          isbn: libro.isbn,
          anioPublicacion: libro.anioPublicacion,
          editorialId: libro.editorialId,
          idioma: libro.idioma,
          descripcion: libro.descripcion,
          editorial: libro.editorial
            ? {
                id: libro.editorial.id,
                nombre: libro.editorial.nombre,
                pais: libro.editorial.pais,
              }
            : undefined,
          autores:
            libro.autores?.map((autor) => ({
              id: autor.id,
              nombre: autor.nombre,
              apellido: autor.apellido,
              nacionalidad: autor.nacionalidad,
            })) || [],
          categorias:
            libro.categorias?.map((categoria) => ({
              id: categoria.id,
              nombre: categoria.nombre,
              descripcion: categoria.descripcion,
            })) || [],
          ejemplares: ejemplaresMapped,
          estadisticas: {
            totalEjemplares: libro.ejemplares?.length || 0,
            disponibles: ejemplaresDisponibles,
            prestados: ejemplaresPrestados,
            enReparacion: ejemplaresEnReparacion,
            vecesPrestado: vecesPrestado,
            ultimoPrestamo: ultimoPrestamo,
          },
        },
        { upsert: true, new: true },
      );

      return true;
    } catch (error) {
      console.error(`Error sincronizando libro ID ${libro?.id}:`, error);
      return false;
    }
  }

  // Handlers para eventos

  async handleLibroCreated(data: any) {
    const libro = await this.libroRepository.findWithRelaciones(data.id);
    if (libro) {
      await this.syncLibro(libro);
    }
  }

  async handleLibroUpdated(data: any) {
    const libro = await this.libroRepository.findWithRelaciones(data.id);
    if (libro) {
      await this.syncLibro(libro);
    }
  }

  async handleLibroDeleted(data: any) {
    await this.libroModel.deleteOne({ id: data.id });
  }

  async handleEjemplarCreated(data: any) {
    const libro = await this.libroRepository.findWithRelaciones(data.libroId);
    if (libro) {
      await this.syncLibro(libro);
    }
  }

  async handleEjemplarUpdated(data: any) {
    // Obtener el libro al que pertenece este ejemplar
    const ejemplar = await this.ejemplarRepository.findOne({
      where: { id: data.id },
      relations: ['libro'],
    });

    if (ejemplar && ejemplar.libro) {
      const libro = await this.libroRepository.findWithRelaciones(
        ejemplar.libro.id,
      );
      if (libro) {
        await this.syncLibro(libro);
      }
    }
  }

  async handleEjemplarDeleted(data: any) {
    // Si conocemos el libroId, podemos sincronizar directamente
    if (data.libroId) {
      const libro = await this.libroRepository.findWithRelaciones(data.libroId);
      if (libro) {
        await this.syncLibro(libro);
      }
    }
  }

  async handlePrestamoCreated(data: any) {
    // Obtener el ejemplar del préstamo
    const prestamo = await this.prestamoRepository.findOne({
      where: { id: data.id },
      relations: ['ejemplar', 'ejemplar.libro'],
    });

    if (prestamo && prestamo.ejemplar && prestamo.ejemplar.libro) {
      const libro = await this.libroRepository.findWithRelaciones(
        prestamo.ejemplar.libro.id,
      );
      if (libro) {
        await this.syncLibro(libro);
      }
    }
  }

  async handlePrestamoDevuelto(data: any) {
    // Similar al handlePrestamoCreated
    const prestamo = await this.prestamoRepository.findOne({
      where: { id: data.id },
      relations: ['ejemplar', 'ejemplar.libro'],
    });

    if (prestamo && prestamo.ejemplar && prestamo.ejemplar.libro) {
      const libro = await this.libroRepository.findWithRelaciones(
        prestamo.ejemplar.libro.id,
      );
      if (libro) {
        await this.syncLibro(libro);
      }
    }
  }
}
