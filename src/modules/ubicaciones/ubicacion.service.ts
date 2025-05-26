// src/modules/ubicaciones/ubicacion.service.ts (completo)
import { Injectable, NotFoundException } from '@nestjs/common';
import { Ubicacion } from './entities/ubicacion.entity';
import { UbicacionRepository } from './repositories/ubicacion.repository';
import { CreateUbicacionDto } from './dto/create-ubicacion.dto';
import { UpdateUbicacionDto } from './dto/update-ubicacion.dto';
import { EventBusService } from '../../common/events/event-bus.service';
import { UbicacionReadModel } from './read-models/ubicacion.read-model';

@Injectable()
export class UbicacionService {
  constructor(
    private ubicacionRepository: UbicacionRepository,
    private ubicacionReadModel: UbicacionReadModel,
    private eventBus: EventBusService,
  ) {}

  async create(createUbicacionDto: CreateUbicacionDto): Promise<Ubicacion> {
    const ubicacion = this.ubicacionRepository.create(createUbicacionDto);
    const ubicacionCreada = await this.ubicacionRepository.save(ubicacion);

    // Publicar evento para sincronización con MongoDB
    await this.eventBus.publish({
      name: 'ubicacion.created',
      data: { id: ubicacionCreada.id },
      timestamp: new Date(),
      aggregateId: ubicacionCreada.id,
    });

    return ubicacionCreada;
  }

  async findAll(): Promise<any[]> {
    try {
      // Intentar leer desde MongoDB (más rápido)
      const ubicacionesMongoDb = await this.ubicacionReadModel.findAll();
      if (ubicacionesMongoDb && ubicacionesMongoDb.length > 0) {
        return ubicacionesMongoDb;
      }
    } catch (error) {
      console.error('Error al leer de MongoDB, fallback a Oracle:', error);
    }

    // Fallback a Oracle si MongoDB falla o no tiene datos
    return this.ubicacionRepository.find();
  }

  async findOne(id: number): Promise<any> {
    try {
      // Intentar leer desde MongoDB (más rápido)
      const ubicacionMongoDb = await this.ubicacionReadModel.findOne(id);
      if (ubicacionMongoDb) {
        return ubicacionMongoDb;
      }
    } catch (error) {
      console.error('Error al leer de MongoDB, fallback a Oracle:', error);
    }

    // Fallback a Oracle si MongoDB falla o no tiene datos
    const ubicacion = await this.ubicacionRepository.findOne({ where: { id } });
    if (!ubicacion) {
      throw new NotFoundException(
        `No se encontró una ubicación con el ID ${id}`,
      );
    }
    return ubicacion;
  }

  async findByEdificio(edificio: string): Promise<any[]> {
    try {
      // Intentar leer desde MongoDB (más rápido)
      const ubicacionesMongoDb =
        await this.ubicacionReadModel.findByEdificio(edificio);
      if (ubicacionesMongoDb && ubicacionesMongoDb.length > 0) {
        return ubicacionesMongoDb;
      }
    } catch (error) {
      console.error('Error al leer de MongoDB, fallback a Oracle:', error);
    }

    // Fallback a Oracle si MongoDB falla o no tiene datos
    return this.ubicacionRepository.findByEdificio(edificio);
  }

  async findByPiso(piso: string): Promise<any[]> {
    try {
      // Intentar leer desde MongoDB (más rápido)
      const ubicacionesMongoDb = await this.ubicacionReadModel.findByPiso(piso);
      if (ubicacionesMongoDb && ubicacionesMongoDb.length > 0) {
        return ubicacionesMongoDb;
      }
    } catch (error) {
      console.error('Error al leer de MongoDB, fallback a Oracle:', error);
    }

    // Fallback a Oracle si MongoDB falla o no tiene datos
    return this.ubicacionRepository.findByPiso(piso);
  }

  async findBySeccion(seccion: string): Promise<any[]> {
    try {
      // Intentar leer desde MongoDB (más rápido)
      const ubicacionesMongoDb =
        await this.ubicacionReadModel.findBySeccion(seccion);
      if (ubicacionesMongoDb && ubicacionesMongoDb.length > 0) {
        return ubicacionesMongoDb;
      }
    } catch (error) {
      console.error('Error al leer de MongoDB, fallback a Oracle:', error);
    }

    // Fallback a Oracle si MongoDB falla o no tiene datos
    return this.ubicacionRepository.findBySeccion(seccion);
  }

  async update(
    id: number,
    updateUbicacionDto: UpdateUbicacionDto,
  ): Promise<Ubicacion> {
    const ubicacion = await this.findOne(id);
    this.ubicacionRepository.merge(ubicacion, updateUbicacionDto);
    const ubicacionActualizada = await this.ubicacionRepository.save(ubicacion);

    // Publicar evento para sincronización con MongoDB
    await this.eventBus.publish({
      name: 'ubicacion.updated',
      data: { id: ubicacionActualizada.id },
      timestamp: new Date(),
      aggregateId: ubicacionActualizada.id,
    });

    return ubicacionActualizada;
  }

  async remove(id: number): Promise<void> {
    const ubicacion = await this.findOne(id);
    await this.ubicacionRepository.remove(ubicacion);

    // Publicar evento para sincronización con MongoDB
    await this.eventBus.publish({
      name: 'ubicacion.deleted',
      data: { id },
      timestamp: new Date(),
      aggregateId: id,
    });
  }

  // Métodos adicionales para consultas optimizadas

  async search(query: string): Promise<any[]> {
    try {
      // Búsqueda de texto completo, más eficiente en MongoDB
      return this.ubicacionReadModel.search(query);
    } catch (error) {
      console.error('Error al leer de MongoDB, fallback a Oracle:', error);

      // Fallback a Oracle con una búsqueda menos potente
      return this.ubicacionRepository
        .createQueryBuilder('ubicacion')
        .where('LOWER(ubicacion.edificio) LIKE LOWER(:query)', {
          query: `%${query}%`,
        })
        .orWhere('LOWER(ubicacion.seccion) LIKE LOWER(:query)', {
          query: `%${query}%`,
        })
        .orWhere('LOWER(ubicacion.estanteria) LIKE LOWER(:query)', {
          query: `%${query}%`,
        })
        .limit(20)
        .getMany();
    }
  }

  async getUbicacionesConMasEjemplares(limit: number = 10): Promise<any[]> {
    try {
      // Esta consulta es más eficiente en MongoDB
      return this.ubicacionReadModel.getUbicacionesConMasEjemplares(limit);
    } catch (error) {
      console.error('Error al leer de MongoDB:', error);

      // No hay un fallback simple para esta consulta en Oracle
      return [];
    }
  }

  async getUbicacionesConMasDisponibilidad(): Promise<any[]> {
    try {
      // Esta consulta es más eficiente en MongoDB
      return this.ubicacionReadModel.getUbicacionesConMasDisponibilidad();
    } catch (error) {
      console.error('Error al leer de MongoDB:', error);

      // No hay un fallback simple para esta consulta en Oracle
      return [];
    }
  }

  async getEstadisticasPorEdificio(): Promise<any[]> {
    try {
      // Esta consulta es más eficiente en MongoDB
      return this.ubicacionReadModel.getEstadisticasPorEdificio();
    } catch (error) {
      console.error('Error al leer de MongoDB:', error);

      // No hay un fallback simple para esta consulta en Oracle
      return [];
    }
  }
}
