import { Injectable, NotFoundException } from '@nestjs/common';
import { Autor } from './entities/autor.entity';
import { AutorRepository } from './repositories/autor.repository';
import { CreateAutorDto } from './dto/create-autor.dto';
import { UpdateAutorDto } from './dto/update-autor.dto';

@Injectable()
export class AutorService {
  constructor(private autorRepository: AutorRepository) {}

  async create(createAutorDto: CreateAutorDto): Promise<Autor> {
    const autor = this.autorRepository.create({
      ...createAutorDto,
      fechaNacimiento: createAutorDto.fechaNacimiento
        ? new Date(createAutorDto.fechaNacimiento)
        : null,
    });
    return this.autorRepository.save(autor);
  }

  async findAll(): Promise<Autor[]> {
    return this.autorRepository.find();
  }

  async findOne(id: number): Promise<Autor> {
    const autor = await this.autorRepository.findOne({ where: { id } });
    if (!autor) {
      throw new NotFoundException(`No se encontró un autor con el ID ${id}`);
    }
    return autor;
  }

  async findByNombre(nombre: string, apellido: string): Promise<Autor[]> {
    return this.autorRepository.findByNombre(nombre, apellido);
  }

  async findByNacionalidad(nacionalidad: string): Promise<Autor[]> {
    return this.autorRepository.findByNacionalidad(nacionalidad);
  }

  async findWithLibros(): Promise<Autor[]> {
    return this.autorRepository.findWithLibros();
  }

  async update(id: number, updateAutorDto: UpdateAutorDto): Promise<Autor> {
    const autor = await this.findOne(id);

    if (updateAutorDto.fechaNacimiento) {
      updateAutorDto.fechaNacimiento = new Date(updateAutorDto.fechaNacimiento);
    }

    this.autorRepository.merge(autor, updateAutorDto);
    return this.autorRepository.save(autor);
  }

  async remove(id: number): Promise<void> {
    const autor = await this.findOne(id);
    await this.autorRepository.remove(autor);
  }
}
