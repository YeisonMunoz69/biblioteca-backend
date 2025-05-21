import { Injectable, NotFoundException } from '@nestjs/common';
import { Editorial } from './entities/editorial.entity';
import { EditorialRepository } from './repositories/editorial.repository';
import { CreateEditorialDto } from './dto/create-editorial.dto';
import { UpdateEditorialDto } from './dto/update-editorial.dto';

@Injectable()
export class EditorialService {
  constructor(private editorialRepository: EditorialRepository) {}

  async create(createEditorialDto: CreateEditorialDto): Promise<Editorial> {
    const editorial = this.editorialRepository.create(createEditorialDto);
    return this.editorialRepository.save(editorial);
  }

  async findAll(): Promise<Editorial[]> {
    return this.editorialRepository.find();
  }

  async findOne(id: number): Promise<Editorial> {
    const editorial = await this.editorialRepository.findOne({ where: { id } });
    if (!editorial) {
      throw new NotFoundException(
        `No se encontró una editorial con el ID ${id}`,
      );
    }
    return editorial;
  }

  async findWithLibros(): Promise<Editorial[]> {
    return this.editorialRepository.findWithLibros();
  }

  async findByNombre(nombre: string): Promise<Editorial[]> {
    return this.editorialRepository.findByNombre(nombre);
  }

  async update(
    id: number,
    updateEditorialDto: UpdateEditorialDto,
  ): Promise<Editorial> {
    const editorial = await this.findOne(id);
    this.editorialRepository.merge(editorial, updateEditorialDto);
    return this.editorialRepository.save(editorial);
  }

  async remove(id: number): Promise<void> {
    const editorial = await this.findOne(id);
    await this.editorialRepository.remove(editorial);
  }
}
