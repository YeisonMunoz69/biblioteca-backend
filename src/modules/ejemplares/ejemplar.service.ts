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
    // Recibimos la fecha como string ISO 8601 y la convertimos a Date
    const ejemplar = this.ejemplarRepository.create({
      ...createEjemplarDto,
      fechaAdquisicion: createEjemplarDto.fechaAdquisicion
        ? new Date(createEjemplarDto.fechaAdquisicion)
        : new Date(),
    });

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

    // Convertir fechas si es necesario
    if (updateEjemplarDto.fechaAdquisicion) {
      updateEjemplarDto.fechaAdquisicion = new Date(
        updateEjemplarDto.fechaAdquisicion,
      );
    }

    this.ejemplarRepository.merge(ejemplar, updateEjemplarDto);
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
