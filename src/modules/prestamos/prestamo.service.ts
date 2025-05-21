import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { Prestamo } from './entities/prestamo.entity';
import { PrestamoRepository } from './repositories/prestamo.repository';
import { CreatePrestamoDto } from './dto/create-prestamo.dto';
import { UpdatePrestamoDto } from './dto/update-prestamo.dto';
import { DevolverPrestamoDto } from './dto/devolver-prestamo.dto';
import { EjemplarRepository } from './../ejemplares/repositories/ejemplar.repository';

@Injectable()
export class PrestamoService {
  constructor(
    private prestamoRepository: PrestamoRepository,
    private ejemplarRepository: EjemplarRepository,
  ) {}

  async create(createPrestamoDto: CreatePrestamoDto): Promise<Prestamo> {
    // Los triggers de Oracle se encargarán de:
    // 1. Verificar que el ejemplar esté disponible
    // 2. Establecer la fecha de devolución según el tipo de usuario
    // 3. Verificar que el usuario no exceda su límite de préstamos
    // 4. Actualizar el estado del ejemplar a 'prestado'

    // Crear el préstamo con los datos básicos
    const prestamo = this.prestamoRepository.create({
      ...createPrestamoDto,
      fechaPrestamo: createPrestamoDto.fechaPrestamo
        ? new Date(createPrestamoDto.fechaPrestamo)
        : new Date(),
      estado: 'activo', // Estado inicial
    });

    return this.prestamoRepository.save(prestamo);
  }

  async findAll(): Promise<Prestamo[]> {
    return this.prestamoRepository.find({
      relations: ['usuario', 'ejemplar', 'ejemplar.libro'],
    });
  }

  async findOne(id: number): Promise<Prestamo> {
    const prestamo = await this.prestamoRepository.findWithRelaciones(id);
    if (!prestamo) {
      throw new NotFoundException(`No se encontró un préstamo con el ID ${id}`);
    }
    return prestamo;
  }

  async findByUsuario(usuarioId: number): Promise<Prestamo[]> {
    return this.prestamoRepository.findByUsuario(usuarioId);
  }

  async findByEjemplar(ejemplarId: number): Promise<Prestamo[]> {
    return this.prestamoRepository.findByEjemplar(ejemplarId);
  }

  async findPrestamosActivos(): Promise<Prestamo[]> {
    return this.prestamoRepository.findPrestamosActivos();
  }

  async findPrestamosAtrasados(): Promise<Prestamo[]> {
    return this.prestamoRepository.findPrestamosAtrasados();
  }

  async update(
    id: number,
    updatePrestamoDto: UpdatePrestamoDto,
  ): Promise<Prestamo> {
    const prestamo = await this.findOne(id);

    // Convertir fechas si es necesario
    if (updatePrestamoDto.fechaPrestamo) {
      updatePrestamoDto.fechaPrestamo = new Date(
        updatePrestamoDto.fechaPrestamo,
      );
    }

    if (updatePrestamoDto.fechaDevolucionReal) {
      updatePrestamoDto.fechaDevolucionReal = new Date(
        updatePrestamoDto.fechaDevolucionReal,
      );
    }

    this.prestamoRepository.merge(prestamo, updatePrestamoDto);
    return this.prestamoRepository.save(prestamo);
  }

  async devolverPrestamo(
    id: number,
    devolverPrestamoDto: DevolverPrestamoDto,
  ): Promise<Prestamo> {
    const prestamo = await this.findOne(id);

    // Verificar que el préstamo esté activo o atrasado
    if (prestamo.estado === 'devuelto') {
      throw new BadRequestException('Este préstamo ya ha sido devuelto');
    }

    // Establecer la fecha de devolución real
    prestamo.fechaDevolucionReal = devolverPrestamoDto.fechaDevolucionReal
      ? new Date(devolverPrestamoDto.fechaDevolucionReal)
      : new Date();

    // Los triggers en la base de datos se encargarán de:
    // 1. Actualizar el estado del préstamo a 'devuelto'
    // 2. Actualizar el estado del ejemplar a 'disponible'
    // 3. Registrar el cambio en el historial

    return this.prestamoRepository.save(prestamo);
  }

  async remove(id: number): Promise<void> {
    const prestamo = await this.findOne(id);
    await this.prestamoRepository.remove(prestamo);
  }
}
