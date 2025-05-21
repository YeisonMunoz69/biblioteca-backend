import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { Ejemplar } from './entities/ejemplar.entity';
import { EjemplarRepository } from './repositories/ejemplar.repository';
import { CreateEjemplarDto } from './dto/create-ejemplar.dto';
import { UpdateEjemplarDto } from './dto/update-ejemplar.dto';

@Injectable()
export class EjemplarService {
  constructor(private ejemplarRepository: EjemplarRepository) {}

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

    return this.ejemplarRepository.save(ejemplar);
  }

  async findAll(): Promise<Ejemplar[]> {
    return this.ejemplarRepository.find({
      relations: ['libro', 'ubicacion'],
    });
  }

  async findOne(id: number): Promise<Ejemplar> {
    const ejemplar = await this.ejemplarRepository.findWithRelaciones(id);
    if (!ejemplar) {
      throw new NotFoundException(`No se encontró un ejemplar con el ID ${id}`);
    }
    return ejemplar;
  }

  async findByLibro(libroId: number): Promise<Ejemplar[]> {
    return this.ejemplarRepository.findByLibro(libroId);
  }

  async findByEstado(estado: string): Promise<Ejemplar[]> {
    return this.ejemplarRepository.findByEstado(estado);
  }

  async findDisponiblesByLibro(libroId: number): Promise<Ejemplar[]> {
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

        // Asignar directamente la fecha al ejemplar en lugar de al DTO
        ejemplar.fechaAdquisicion = fecha;

        // Eliminar la fecha del DTO para que no intente asignarla de nuevo en el merge
        delete dtoCopy.fechaAdquisicion;
      } catch (error) {
        throw new BadRequestException(
          'Formato de fecha inválido para fechaAdquisicion',
        );
      }
    }

    // Mezclar el resto de los cambios y guardar
    this.ejemplarRepository.merge(ejemplar, dtoCopy);
    return this.ejemplarRepository.save(ejemplar);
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
    return this.ejemplarRepository.save(ejemplar);
  }

  async remove(id: number): Promise<void> {
    const ejemplar = await this.findOne(id);
    await this.ejemplarRepository.remove(ejemplar);
  }
}
