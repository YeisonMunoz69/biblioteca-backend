import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { Autor } from './entities/autor.entity';
import { AutorRepository } from './repositories/autor.repository';
import { CreateAutorDto } from './dto/create-autor.dto';
import { UpdateAutorDto } from './dto/update-autor.dto';
import { EventBusService } from '../../common/events/event-bus.service';
import { AutorReadModel } from './read-models/autor.read-model';

@Injectable()
export class AutorService {
  constructor(
    private autorRepository: AutorRepository,
    private eventBus: EventBusService,
    private autorReadModel: AutorReadModel,
  ) {}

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
    // Al final del método create, justo después de guardar el autor en Oracle
    const autorCreado = await this.autorRepository.save(autor);

    // Publicar evento para sincronización con MongoDB
    await this.eventBus.publish({
      name: 'autor.created',
      data: { id: autorCreado.id },
      timestamp: new Date(),
      aggregateId: autorCreado.id,
    });

    return autorCreado;
  }

  async findAll(): Promise<any[]> {
    try {
      // Intentar leer desde MongoDB (más rápido)
      const autoresMongoDb = await this.autorReadModel.findAll();
      if (autoresMongoDb && autoresMongoDb.length > 0) {
        return autoresMongoDb;
      }
    } catch (error) {
      console.error('Error al leer de MongoDB, fallback a Oracle:', error);
    }

    // Fallback a Oracle si MongoDB falla o no tiene datos
    return this.autorRepository.find();
  }

  async findOne(id: number): Promise<any> {
    try {
      // Intentar leer desde MongoDB (más rápido)
      const autorMongoDb = await this.autorReadModel.findOne(id);
      if (autorMongoDb) {
        return autorMongoDb;
      }
    } catch (error) {
      console.error('Error al leer de MongoDB, fallback a Oracle:', error);
    }

    // Fallback a Oracle si MongoDB falla o no tiene datos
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
    const autorActualizado = await this.autorRepository.save(autor);
    await this.eventBus.publish({
      name: 'autor.updated',
      data: { id: autor.id },
      timestamp: new Date(),
      aggregateId: autor.id,
    });
    return autorActualizado;
  }

  async remove(id: number): Promise<void> {
    const autor = await this.findOne(id);
    await this.autorRepository.remove(autor);

    await this.eventBus.publish({
      name: 'autor.deleted',
      data: { id },
      timestamp: new Date(),
      aggregateId: id,
    });
  }
}
