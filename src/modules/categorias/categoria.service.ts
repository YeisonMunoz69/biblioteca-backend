import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { Categoria } from './entities/categoria.entity';
import { CategoriaRepository } from './repositories/categoria.repository';
import { CreateCategoriaDto } from './dto/create-categoria.dto';
import { UpdateCategoriaDto } from './dto/update-categoria.dto';

@Injectable()
export class CategoriaService {
  constructor(private categoriaRepository: CategoriaRepository) {}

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
    return this.categoriaRepository.save(categoria);
  }

  async findAll(): Promise<Categoria[]> {
    return this.categoriaRepository.find();
  }

  async findOne(id: number): Promise<Categoria> {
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

  async findCategoriasPrincipales(): Promise<Categoria[]> {
    return this.categoriaRepository.findCategoriasPrincipales();
  }

  async findSubcategorias(categoriaId: number): Promise<Categoria[]> {
    return this.categoriaRepository.findSubcategorias(categoriaId);
  }

  async findWithJerarquia(): Promise<Categoria[]> {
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
    return this.categoriaRepository.save(categoria);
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
  }
}
