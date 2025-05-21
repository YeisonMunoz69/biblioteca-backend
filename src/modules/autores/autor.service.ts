import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { Autor } from './entities/autor.entity';
import { AutorRepository } from './repositories/autor.repository';
import { CreateAutorDto } from './dto/create-autor.dto';
import { UpdateAutorDto } from './dto/update-autor.dto';

@Injectable()
export class AutorService {
  constructor(private autorRepository: AutorRepository) {}

  async create(createAutorDto: CreateAutorDto): Promise<Autor> {
    // Crear una nueva instancia del autor
    const autor = new Autor();
    autor.nombre = createAutorDto.nombre;
    autor.apellido = createAutorDto.apellido;
    autor.nacionalidad = createAutorDto.nacionalidad;

    // Convertir manualmente la fecha de nacimiento si está presente
    if (createAutorDto.fechaNacimiento) {
      try {
        const fecha = new Date(createAutorDto.fechaNacimiento);

        // Verificar que la fecha sea válida
        if (isNaN(fecha.getTime())) {
          throw new Error('Fecha inválida');
        }

        // Usar solo la fecha sin componente de tiempo
        fecha.setUTCHours(0, 0, 0, 0);

        autor.fechaNacimiento = fecha;
      } catch (error) {
        throw new BadRequestException(
          'Formato de fecha inválido para fechaNacimiento',
        );
      }
    }

    // Guardar y devolver el autor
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

    // Crear una copia del DTO para no modificar el original
    const dtoCopy = { ...updateAutorDto };

    // Manejar la fecha de nacimiento si está presente
    if (dtoCopy.fechaNacimiento) {
      try {
        const fecha = new Date(dtoCopy.fechaNacimiento);

        // Verificar que la fecha sea válida
        if (isNaN(fecha.getTime())) {
          throw new Error('Fecha inválida');
        }

        // Usar solo la fecha sin componente de tiempo
        fecha.setUTCHours(0, 0, 0, 0);

        // Asignar directamente la fecha al autor en lugar de al DTO
        autor.fechaNacimiento = fecha;

        // Eliminar la fecha del DTO para que no intente asignarla de nuevo en el merge
        delete dtoCopy.fechaNacimiento;
      } catch (error) {
        throw new BadRequestException(
          'Formato de fecha inválido para fechaNacimiento',
        );
      }
    }

    // Mezclar el resto de los cambios y guardar
    this.autorRepository.merge(autor, dtoCopy);
    return this.autorRepository.save(autor);
  }

  async remove(id: number): Promise<void> {
    const autor = await this.findOne(id);
    await this.autorRepository.remove(autor);
  }
}
