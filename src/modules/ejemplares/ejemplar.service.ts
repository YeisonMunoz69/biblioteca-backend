import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { Ejemplar } from './entities/ejemplar.entity';
import { EjemplarRepository } from './repositories/ejemplar.repository';
import { CreateEjemplarDto } from './dto/create-ejemplar.dto';
import { UpdateEjemplarDto } from './dto/update-ejemplar.dto';
import { EventBusService } from '../../common/events/event-bus.service';
import { EjemplarReadModel } from './read-models/ejemplar.read-model';

@Injectable()
export class EjemplarService {
  constructor(
    private ejemplarRepository: EjemplarRepository,
    private ejemplarReadModel: EjemplarReadModel,
    private eventBus: EventBusService,
  ) {}

  async create(createEjemplarDto: CreateEjemplarDto): Promise<Ejemplar> {
    // Crear una nueva instancia de ejemplar
    const ejemplar = this.ejemplarRepository.create({
      ...createEjemplarDto,
    });

    // Procesar la fecha de adquisición si está presente
    if (createEjemplarDto.fechaAdquisicion) {
      try {
        const fecha = new Date(createEjemplarDto.fechaAdquisicion);

        // Verificar que la fecha sea válida
        if (isNaN(fecha.getTime())) {
          throw new Error('Fecha inválida');
        }

        // Usar solo la fecha sin componente de tiempo
        fecha.setUTCHours(0, 0, 0, 0);

        ejemplar.fechaAdquisicion = fecha;
      } catch (error) {
        throw new BadRequestException(
          'Formato de fecha inválido para fechaAdquisicion',
        );
      }
    } else {
      // Si no se proporciona fecha, usar la fecha actual
      ejemplar.fechaAdquisicion = new Date();
    }

    // Guardar en Oracle
    const ejemplarCreado = await this.ejemplarRepository.save(ejemplar);

    // Publicar evento para sincronización con MongoDB
    await this.eventBus.publish({
      name: 'ejemplar.created',
      data: { id: ejemplarCreado.id, libroId: ejemplarCreado.libroId },
      timestamp: new Date(),
      aggregateId: ejemplarCreado.id,
    });

    return ejemplarCreado;
  }

  async findAll(): Promise<any[]> {
    try {
      // Intentar leer desde MongoDB (más rápido)
      const ejemplaresMongoDb = await this.ejemplarReadModel.findAll();
      if (ejemplaresMongoDb && ejemplaresMongoDb.length > 0) {
        return ejemplaresMongoDb;
      }
    } catch (error) {
      console.error('Error al leer de MongoDB, fallback a Oracle:', error);
    }

    // Fallback a Oracle si MongoDB falla o no tiene datos
    return this.ejemplarRepository.find({
      relations: ['libro', 'ubicacion'],
    });
  }

  async findOne(id: number): Promise<any> {
    try {
      // Intentar leer desde MongoDB (más rápido)
      const ejemplarMongoDb = await this.ejemplarReadModel.findOne(id);
      if (ejemplarMongoDb) {
        return ejemplarMongoDb;
      }
    } catch (error) {
      console.error('Error al leer de MongoDB, fallback a Oracle:', error);
    }

    // Fallback a Oracle si MongoDB falla o no tiene datos
    const ejemplar = await this.ejemplarRepository.findWithRelaciones(id);
    if (!ejemplar) {
      throw new NotFoundException(`No se encontró un ejemplar con el ID ${id}`);
    }
    return ejemplar;
  }

  async findByLibro(libroId: number): Promise<any[]> {
    try {
      // Intentar leer desde MongoDB (más rápido)
      const ejemplaresMongoDb =
        await this.ejemplarReadModel.findByLibro(libroId);
      if (ejemplaresMongoDb && ejemplaresMongoDb.length > 0) {
        return ejemplaresMongoDb;
      }
    } catch (error) {
      console.error('Error al leer de MongoDB, fallback a Oracle:', error);
    }

    // Fallback a Oracle si MongoDB falla o no tiene datos
    return this.ejemplarRepository.findByLibro(libroId);
  }

  async findByEstado(estado: string): Promise<any[]> {
    try {
      // Intentar leer desde MongoDB (más rápido)
      const ejemplaresMongoDb =
        await this.ejemplarReadModel.findByEstado(estado);
      if (ejemplaresMongoDb && ejemplaresMongoDb.length > 0) {
        return ejemplaresMongoDb;
      }
    } catch (error) {
      console.error('Error al leer de MongoDB, fallback a Oracle:', error);
    }

    // Fallback a Oracle si MongoDB falla o no tiene datos
    return this.ejemplarRepository.findByEstado(estado);
  }

  async findDisponiblesByLibro(libroId: number): Promise<any[]> {
    try {
      // Intentar leer desde MongoDB (más rápido)
      const ejemplaresMongoDb =
        await this.ejemplarReadModel.findDisponiblesByLibro(libroId);
      if (ejemplaresMongoDb && ejemplaresMongoDb.length > 0) {
        return ejemplaresMongoDb;
      }
    } catch (error) {
      console.error('Error al leer de MongoDB, fallback a Oracle:', error);
    }

    // Fallback a Oracle si MongoDB falla o no tiene datos
    return this.ejemplarRepository.findDisponiblesByLibro(libroId);
  }

  async update(
    id: number,
    updateEjemplarDto: UpdateEjemplarDto,
  ): Promise<Ejemplar> {
    const ejemplar = await this.findOne(id);

    // Crear una copia del DTO para no modificar el original
    const dtoCopy = { ...updateEjemplarDto };

    // Procesar la fecha de adquisición si está presente
    if (dtoCopy.fechaAdquisicion) {
      try {
        const fecha = new Date(dtoCopy.fechaAdquisicion);

        // Verificar que la fecha sea válida
        if (isNaN(fecha.getTime())) {
          throw new Error('Fecha inválida');
        }

        // Usar solo la fecha sin componente de tiempo
        fecha.setUTCHours(0, 0, 0, 0);

        // Asignar directamente al ejemplar en lugar de al DTO
        ejemplar.fechaAdquisicion = fecha;

        // Eliminar del DTO para evitar doble procesamiento
        delete dtoCopy.fechaAdquisicion;
      } catch (error) {
        throw new BadRequestException(
          'Formato de fecha inválido para fechaAdquisicion',
        );
      }
    }

    // Mezclar el resto de los cambios y guardar
    this.ejemplarRepository.merge(ejemplar, dtoCopy);
    const ejemplarActualizado = await this.ejemplarRepository.save(ejemplar);

    // Publicar evento para sincronización con MongoDB
    await this.eventBus.publish({
      name: 'ejemplar.updated',
      data: {
        id: ejemplarActualizado.id,
        libroId: ejemplarActualizado.libroId,
      },
      timestamp: new Date(),
      aggregateId: ejemplarActualizado.id,
    });

    return ejemplarActualizado;
  }

  async cambiarEstado(id: number, nuevoEstado: string): Promise<Ejemplar> {
    const estadosValidos = ['disponible', 'prestado', 'en reparación'];

    if (!estadosValidos.includes(nuevoEstado)) {
      throw new BadRequestException(
        `Estado inválido. Debe ser uno de: ${estadosValidos.join(', ')}`,
      );
    }

    const ejemplar = await this.findOne(id);
    ejemplar.estado = nuevoEstado;
    const ejemplarActualizado = await this.ejemplarRepository.save(ejemplar);

    // Publicar evento para sincronización con MongoDB
    await this.eventBus.publish({
      name: 'ejemplar.updated',
      data: {
        id: ejemplarActualizado.id,
        libroId: ejemplarActualizado.libroId,
      },
      timestamp: new Date(),
      aggregateId: ejemplarActualizado.id,
    });

    return ejemplarActualizado;
  }

  async remove(id: number): Promise<void> {
    const ejemplar = await this.findOne(id);
    const libroId = ejemplar.libroId; // Guardar el libroId para el evento

    await this.ejemplarRepository.remove(ejemplar);

    // Publicar evento para sincronización con MongoDB
    await this.eventBus.publish({
      name: 'ejemplar.deleted',
      data: { id, libroId },
      timestamp: new Date(),
      aggregateId: id,
    });
  }

  // Métodos adicionales para consultas optimizadas

  async countByLibro(libroId: number): Promise<any> {
    try {
      // Esta consulta es más eficiente en MongoDB
      return this.ejemplarReadModel.countByLibro(libroId);
    } catch (error) {
      console.error('Error al leer de MongoDB, fallback a Oracle:', error);

      // Fallback a Oracle (menos eficiente)
      const ejemplares = await this.ejemplarRepository.findByLibro(libroId);

      const counts = {
        total: ejemplares.length,
        disponibles: ejemplares.filter((e) => e.estado === 'disponible').length,
        prestados: ejemplares.filter((e) => e.estado === 'prestado').length,
        enReparacion: ejemplares.filter((e) => e.estado === 'en reparación')
          .length,
      };

      return counts;
    }
  }

  async findMasPrestados(limit: number = 10): Promise<any[]> {
    try {
      // Esta consulta es más eficiente en MongoDB
      return this.ejemplarReadModel.findMasPrestados(limit);
    } catch (error) {
      console.error('Error al leer de MongoDB:', error);

      // No hay un fallback simple para esta consulta en Oracle
      return [];
    }
  }

  async search(query: string): Promise<any[]> {
    try {
      // Búsqueda de texto completo, más eficiente en MongoDB
      return this.ejemplarReadModel.search(query);
    } catch (error) {
      console.error('Error al leer de MongoDB:', error);

      // No hay un fallback simple para esta consulta en Oracle
      return [];
    }
  }
}
