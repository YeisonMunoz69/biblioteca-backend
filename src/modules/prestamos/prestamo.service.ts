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
      estado: 'activo', // Estado inicial
    });

    // Procesar la fecha de préstamo
    if (createPrestamoDto.fechaPrestamo) {
      try {
        const fecha = new Date(createPrestamoDto.fechaPrestamo);

        // Verificar que la fecha sea válida
        if (isNaN(fecha.getTime())) {
          throw new Error('Fecha inválida');
        }

        prestamo.fechaPrestamo = fecha;
      } catch (error) {
        throw new BadRequestException(
          'Formato de fecha inválido para fechaPrestamo',
        );
      }
    } else {
      // Si no se proporciona fecha, usar la fecha actual
      prestamo.fechaPrestamo = new Date();
    }

    // Procesar la fecha de devolución prevista si está presente
    if (createPrestamoDto.fechaDevolucionPrevista) {
      try {
        const fecha = new Date(createPrestamoDto.fechaDevolucionPrevista);

        // Verificar que la fecha sea válida
        if (isNaN(fecha.getTime())) {
          throw new Error('Fecha inválida');
        }

        prestamo.fechaDevolucionPrevista = fecha;
      } catch (error) {
        throw new BadRequestException(
          'Formato de fecha inválido para fechaDevolucionPrevista',
        );
      }
    }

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

    // Crear una copia del DTO para no modificar el original
    const dtoCopy = { ...updatePrestamoDto };

    // Procesar fechaPrestamo si está presente
    if (dtoCopy.fechaPrestamo) {
      try {
        const fecha = new Date(dtoCopy.fechaPrestamo);

        // Verificar que la fecha sea válida
        if (isNaN(fecha.getTime())) {
          throw new Error('Fecha inválida');
        }

        // Asignar directamente al prestamo
        prestamo.fechaPrestamo = fecha;

        // Eliminar del DTO para evitar doble procesamiento
        delete dtoCopy.fechaPrestamo;
      } catch (error) {
        throw new BadRequestException(
          'Formato de fecha inválido para fechaPrestamo',
        );
      }
    }

    // Procesar fechaDevolucionPrevista si está presente
    if (dtoCopy.fechaDevolucionPrevista) {
      try {
        const fecha = new Date(dtoCopy.fechaDevolucionPrevista);

        // Verificar que la fecha sea válida
        if (isNaN(fecha.getTime())) {
          throw new Error('Fecha inválida');
        }

        // Asignar directamente al prestamo
        prestamo.fechaDevolucionPrevista = fecha;

        // Eliminar del DTO para evitar doble procesamiento
        delete dtoCopy.fechaDevolucionPrevista;
      } catch (error) {
        throw new BadRequestException(
          'Formato de fecha inválido para fechaDevolucionPrevista',
        );
      }
    }

    // Procesar fechaDevolucionReal si está presente
    if (dtoCopy.fechaDevolucionReal) {
      try {
        const fecha = new Date(dtoCopy.fechaDevolucionReal);

        // Verificar que la fecha sea válida
        if (isNaN(fecha.getTime())) {
          throw new Error('Fecha inválida');
        }

        // Asignar directamente al prestamo
        prestamo.fechaDevolucionReal = fecha;

        // Eliminar del DTO para evitar doble procesamiento
        delete dtoCopy.fechaDevolucionReal;
      } catch (error) {
        throw new BadRequestException(
          'Formato de fecha inválido para fechaDevolucionReal',
        );
      }
    }

    // Mezclar el resto de los cambios
    this.prestamoRepository.merge(prestamo, dtoCopy);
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

    // Procesar la fecha de devolución real
    if (devolverPrestamoDto.fechaDevolucionReal) {
      try {
        const fecha = new Date(devolverPrestamoDto.fechaDevolucionReal);

        // Verificar que la fecha sea válida
        if (isNaN(fecha.getTime())) {
          throw new Error('Fecha inválida');
        }

        prestamo.fechaDevolucionReal = fecha;
      } catch (error) {
        throw new BadRequestException(
          'Formato de fecha inválido para fechaDevolucionReal',
        );
      }
    } else {
      // Si no se proporciona fecha, usar la fecha actual
      prestamo.fechaDevolucionReal = new Date();
    }

    // Establecer el estado del préstamo como 'devuelto'
    prestamo.estado = 'devuelto';

    // Buscar el ejemplar asociado y actualizarlo a 'disponible'
    const ejemplar = await this.ejemplarRepository.findOne({
      where: { id: prestamo.ejemplarId },
    });

    if (ejemplar) {
      // Cambiar el estado del ejemplar a 'disponible'
      ejemplar.estado = 'disponible';
      // Guardar el ejemplar actualizado
      await this.ejemplarRepository.save(ejemplar);
    } else {
      throw new NotFoundException(
        `No se encontró el ejemplar con ID ${prestamo.ejemplarId}`,
      );
    }

    // Guardar el préstamo actualizado
    return this.prestamoRepository.save(prestamo);
  }

  async remove(id: number): Promise<void> {
    const prestamo = await this.findOne(id);
    await this.prestamoRepository.remove(prestamo);
  }

  async findPrestamosActivosByUsuario(usuarioId: number): Promise<Prestamo[]> {
    return this.prestamoRepository.findPrestamosActivosByUsuario(usuarioId);
  }

  async findPrestamosAtrasadosByUsuario(
    usuarioId: number,
  ): Promise<Prestamo[]> {
    return this.prestamoRepository.findPrestamosAtrasadosByUsuario(usuarioId);
  }
}
