import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { Categoria } from './entities/categoria.entity';
import { CategoriaRepository } from './repositories/categoria.repository';
import { CreateCategoriaDto } from './dto/create-categoria.dto';
import { UpdateCategoriaDto } from './dto/update-categoria.dto';
import { EventBusService } from '../../common/events/event-bus.service';
import { CategoriaReadModel } from './read-models/categoria.read-model';

@Injectable()
export class CategoriaService {
  constructor(
    private categoriaRepository: CategoriaRepository,
    private categoriaReadModel: CategoriaReadModel,
    private eventBus: EventBusService,
  ) {}

  async create(createCategoriaDto: CreateCategoriaDto): Promise<Categoria> {
    // Verificar que la categoría padre existe si se proporciona
    if (createCategoriaDto.categoriaPadreId) {
      const categoriaPadre = await this.categoriaRepository.findOne({
        where: { id: createCategoriaDto.categoriaPadreId },
      });

      if (!categoriaPadre) {
        throw new NotFoundException(
          `No se encontró la categoría padre con ID ${createCategoriaDto.categoriaPadreId}`,
        );
      }
    }

    const categoria = this.categoriaRepository.create(createCategoriaDto);
    const categoriaCreada = await this.categoriaRepository.save(categoria);

    // Publicar evento para sincronización con MongoDB
    await this.eventBus.publish({
      name: 'categoria.created',
      data: { id: categoriaCreada.id },
      timestamp: new Date(),
      aggregateId: categoriaCreada.id,
    });

    return categoriaCreada;
  }

  async findAll(): Promise<any[]> {
    try {
      // Intentar leer desde MongoDB (más rápido)
      const categoriasMongoDb = await this.categoriaReadModel.findAll();
      if (categoriasMongoDb && categoriasMongoDb.length > 0) {
        return categoriasMongoDb;
      }
    } catch (error) {
      console.error('Error al leer de MongoDB, fallback a Oracle:', error);
    }

    // Fallback a Oracle si MongoDB falla o no tiene datos
    return this.categoriaRepository.find();
  }

  async findOne(id: number): Promise<any> {
    try {
      // Intentar leer desde MongoDB (más rápido)
      const categoriaMongoDb = await this.categoriaReadModel.findOne(id);
      if (categoriaMongoDb) {
        return categoriaMongoDb;
      }
    } catch (error) {
      console.error('Error al leer de MongoDB, fallback a Oracle:', error);
    }

    // Fallback a Oracle si MongoDB falla o no tiene datos
    const categoria = await this.categoriaRepository.findOne({
      where: { id },
      relations: ['categoriaPadre', 'subcategorias'],
    });

    if (!categoria) {
      throw new NotFoundException(
        `No se encontró una categoría con el ID ${id}`,
      );
    }
    return categoria;
  }

  async findCategoriasPrincipales(): Promise<any[]> {
    try {
      // Intentar leer desde MongoDB (más rápido)
      const categoriasMongoDb =
        await this.categoriaReadModel.findCategoriasPrincipales();
      if (categoriasMongoDb && categoriasMongoDb.length > 0) {
        return categoriasMongoDb;
      }
    } catch (error) {
      console.error('Error al leer de MongoDB, fallback a Oracle:', error);
    }

    // Fallback a Oracle si MongoDB falla o no tiene datos
    return this.categoriaRepository.findCategoriasPrincipales();
  }

  async findSubcategorias(categoriaId: number): Promise<any[]> {
    try {
      // Intentar leer desde MongoDB (más rápido)
      const subcategoriasMongoDb =
        await this.categoriaReadModel.findSubcategorias(categoriaId);
      if (subcategoriasMongoDb && subcategoriasMongoDb.length > 0) {
        return subcategoriasMongoDb;
      }
    } catch (error) {
      console.error('Error al leer de MongoDB, fallback a Oracle:', error);
    }

    // Fallback a Oracle si MongoDB falla o no tiene datos
    return this.categoriaRepository.findSubcategorias(categoriaId);
  }

  async findWithJerarquia(): Promise<any[]> {
    try {
      // Intentar leer desde MongoDB (más rápido)
      const jerarquiaMongoDb =
        await this.categoriaReadModel.findWithJerarquia();
      if (jerarquiaMongoDb && jerarquiaMongoDb.length > 0) {
        return jerarquiaMongoDb;
      }
    } catch (error) {
      console.error('Error al leer de MongoDB, fallback a Oracle:', error);
    }

    // Fallback a Oracle si MongoDB falla o no tiene datos
    return this.categoriaRepository.findWithJerarquia();
  }

  async update(
    id: number,
    updateCategoriaDto: UpdateCategoriaDto,
  ): Promise<Categoria> {
    const categoria = await this.findOne(id);

    // Verificar que no se esté asignando a sí misma como categoría padre
    if (
      updateCategoriaDto.categoriaPadreId &&
      updateCategoriaDto.categoriaPadreId === id
    ) {
      throw new BadRequestException(
        'Una categoría no puede ser su propia categoría padre',
      );
    }

    // Verificar que la categoría padre existe si se proporciona
    if (updateCategoriaDto.categoriaPadreId) {
      const categoriaPadre = await this.categoriaRepository.findOne({
        where: { id: updateCategoriaDto.categoriaPadreId },
      });

      if (!categoriaPadre) {
        throw new NotFoundException(
          `No se encontró la categoría padre con ID ${updateCategoriaDto.categoriaPadreId}`,
        );
      }
    }

    this.categoriaRepository.merge(categoria, updateCategoriaDto);
    const categoriaActualizada = await this.categoriaRepository.save(categoria);

    // Publicar evento para sincronización con MongoDB
    await this.eventBus.publish({
      name: 'categoria.updated',
      data: { id: categoriaActualizada.id },
      timestamp: new Date(),
      aggregateId: categoriaActualizada.id,
    });

    return categoriaActualizada;
  }

  async remove(id: number): Promise<void> {
    const categoria = await this.findOne(id);

    // Verificar si tiene subcategorías
    if (categoria.subcategorias && categoria.subcategorias.length > 0) {
      throw new BadRequestException(
        'No se puede eliminar una categoría que tiene subcategorías',
      );
    }

    await this.categoriaRepository.remove(categoria);

    // Publicar evento para sincronización con MongoDB
    await this.eventBus.publish({
      name: 'categoria.deleted',
      data: { id },
      timestamp: new Date(),
      aggregateId: id,
    });
  }
}
