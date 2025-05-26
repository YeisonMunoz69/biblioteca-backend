import { Injectable, NotFoundException } from '@nestjs/common';
import { Editorial } from './entities/editorial.entity';
import { EditorialRepository } from './repositories/editorial.repository';
import { CreateEditorialDto } from './dto/create-editorial.dto';
import { UpdateEditorialDto } from './dto/update-editorial.dto';
import { EventBusService } from '../../common/events/event-bus.service';
import { EditorialReadModel } from './read-models/editorial.read-model';

@Injectable()
export class EditorialService {
  constructor(
    private editorialRepository: EditorialRepository,
    private editorialReadModel: EditorialReadModel,
    private eventBus: EventBusService,
  ) {}

  async create(createEditorialDto: CreateEditorialDto): Promise<Editorial> {
    const editorial = this.editorialRepository.create(createEditorialDto);
    const editorialCreada = await this.editorialRepository.save(editorial);

    // Publicar evento para sincronización con MongoDB
    await this.eventBus.publish({
      name: 'editorial.created',
      data: { id: editorialCreada.id },
      timestamp: new Date(),
      aggregateId: editorialCreada.id,
    });

    return editorialCreada;
  }

  async findAll(): Promise<any[]> {
    try {
      // Intentar leer desde MongoDB (más rápido)
      const editorialesMongoDb = await this.editorialReadModel.findAll();
      if (editorialesMongoDb && editorialesMongoDb.length > 0) {
        return editorialesMongoDb;
      }
    } catch (error) {
      console.error('Error al leer de MongoDB, fallback a Oracle:', error);
    }

    // Fallback a Oracle si MongoDB falla o no tiene datos
    return this.editorialRepository.find();
  }

  async findOne(id: number): Promise<any> {
    try {
      // Intentar leer desde MongoDB (más rápido)
      const editorialMongoDb = await this.editorialReadModel.findOne(id);
      if (editorialMongoDb) {
        return editorialMongoDb;
      }
    } catch (error) {
      console.error('Error al leer de MongoDB, fallback a Oracle:', error);
    }

    // Fallback a Oracle si MongoDB falla o no tiene datos
    const editorial = await this.editorialRepository.findOne({ where: { id } });
    if (!editorial) {
      throw new NotFoundException(
        `No se encontró una editorial con el ID ${id}`,
      );
    }
    return editorial;
  }

  async findWithLibros(): Promise<any[]> {
    try {
      // Intentar leer desde MongoDB (más rápido)
      const editorialesMongoDb = await this.editorialReadModel.findWithLibros();
      if (editorialesMongoDb && editorialesMongoDb.length > 0) {
        return editorialesMongoDb;
      }
    } catch (error) {
      console.error('Error al leer de MongoDB, fallback a Oracle:', error);
    }

    // Fallback a Oracle si MongoDB falla o no tiene datos
    return this.editorialRepository.findWithLibros();
  }

  async findByNombre(nombre: string): Promise<any[]> {
    try {
      // Intentar leer desde MongoDB (más rápido)
      const editorialesMongoDb =
        await this.editorialReadModel.findByNombre(nombre);
      if (editorialesMongoDb && editorialesMongoDb.length > 0) {
        return editorialesMongoDb;
      }
    } catch (error) {
      console.error('Error al leer de MongoDB, fallback a Oracle:', error);
    }

    // Fallback a Oracle si MongoDB falla o no tiene datos
    return this.editorialRepository.findByNombre(nombre);
  }

  async update(
    id: number,
    updateEditorialDto: UpdateEditorialDto,
  ): Promise<Editorial> {
    const editorial = await this.findOne(id);
    this.editorialRepository.merge(editorial, updateEditorialDto);
    const editorialActualizada = await this.editorialRepository.save(editorial);

    // Publicar evento para sincronización con MongoDB
    await this.eventBus.publish({
      name: 'editorial.updated',
      data: { id: editorialActualizada.id },
      timestamp: new Date(),
      aggregateId: editorialActualizada.id,
    });

    return editorialActualizada;
  }

  async remove(id: number): Promise<void> {
    const editorial = await this.findOne(id);
    await this.editorialRepository.remove(editorial);

    // Publicar evento para sincronización con MongoDB
    await this.eventBus.publish({
      name: 'editorial.deleted',
      data: { id },
      timestamp: new Date(),
      aggregateId: id,
    });
  }

  // Métodos adicionales para consultas optimizadas

  async getEditorialesPopulares(limit: number = 10): Promise<any[]> {
    try {
      // Esta consulta es más eficiente en MongoDB
      return this.editorialReadModel.getEditorialesPopulares(limit);
    } catch (error) {
      console.error('Error al leer de MongoDB:', error);

      // No hay un fallback simple para esta consulta en Oracle
      return [];
    }
  }

  async search(query: string): Promise<any[]> {
    try {
      // Búsqueda de texto completo, más eficiente en MongoDB
      return this.editorialReadModel.search(query);
    } catch (error) {
      console.error('Error al leer de MongoDB, fallback a Oracle:', error);

      // Fallback a Oracle con una búsqueda menos potente
      return this.editorialRepository
        .createQueryBuilder('editorial')
        .where('LOWER(editorial.nombre) LIKE LOWER(:query)', {
          query: `%${query}%`,
        })
        .orWhere('LOWER(editorial.pais) LIKE LOWER(:query)', {
          query: `%${query}%`,
        })
        .limit(20)
        .getMany();
    }
  }
}
