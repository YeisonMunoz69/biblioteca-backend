import {
  Injectable,
  NotFoundException,
  BadRequestException,
  ConflictException,
} from '@nestjs/common';
import { In, IsNull } from 'typeorm';
import { Prestamo } from './entities/prestamo.entity';
import { PrestamoRepository } from './repositories/prestamo.repository';
import { CreatePrestamoDto } from './dto/create-prestamo.dto';
import { UpdatePrestamoDto } from './dto/update-prestamo.dto';
import { DevolverPrestamoDto } from './dto/devolver-prestamo.dto';
import { EventBusService } from '../../common/events/event-bus.service';
import { PrestamoReadModel } from './read-models/prestamo.read-model';

@Injectable()
export class PrestamoService {
  constructor(
    private prestamoRepository: PrestamoRepository,
    private prestamoReadModel: PrestamoReadModel,
    private eventBus: EventBusService,
  ) {}

  // La proyección de MongoDB se usa solo para consultas. Las modificaciones
  // necesitan el identificador y el estado actuales de la fila de Oracle.
  private async buscarEnOracle(id: number): Promise<Prestamo> {
    const prestamo = await this.prestamoRepository.findOneBy({ id });
    if (!prestamo) {
      throw new NotFoundException(`No se encontró un préstamo con el ID ${id}`);
    }
    return prestamo;
  }

  private async publicarCambio(
    id: number,
    name: 'prestamo.created' | 'prestamo.updated' | 'prestamo.devuelto',
  ): Promise<Prestamo> {
    // Los disparadores pueden cambiar el estado y la fecha de vencimiento.
    const prestamo = await this.buscarEnOracle(id);
    const { usuarioId, ejemplarId } = prestamo;
    await this.eventBus.publish({
      name,
      data: { id, usuarioId, ejemplarId },
      timestamp: new Date(),
      aggregateId: id,
    });
    return prestamo;
  }

  async create(dto: CreatePrestamoDto): Promise<Prestamo> {
    const prestamo = this.prestamoRepository.create({
      usuarioId: dto.usuarioId,
      ejemplarId: dto.ejemplarId,
      fechaPrestamo: dto.fechaPrestamo
        ? new Date(dto.fechaPrestamo)
        : new Date(),
      estado: 'activo',
    });
    try {
      const { id } = await this.prestamoRepository.save(prestamo);
      return this.publicarCambio(id, 'prestamo.created');
    } catch (error) {
      const numero = error.driverError?.errorNum ?? error.errorNum;
      if (numero === 20001) {
        throw new ConflictException('El ejemplar no está disponible');
      }
      if (numero === 20002) {
        throw new ConflictException(
          'El usuario alcanzó su límite de préstamos',
        );
      }
      if (numero === 1403 || numero === 2291) {
        throw new NotFoundException('No se encontró el usuario o el ejemplar');
      }
      throw error;
    }
  }

  async findAll(): Promise<any[]> {
    try {
      // Intentar leer desde MongoDB (más rápido)
      const prestamosMongoDb = await this.prestamoReadModel.findAll();
      if (prestamosMongoDb && prestamosMongoDb.length > 0) {
        return prestamosMongoDb;
      }
    } catch (error) {
      console.error('Error al leer de MongoDB, fallback a Oracle:', error);
    }

    // Fallback a Oracle si MongoDB falla o no tiene datos
    return this.prestamoRepository.find({
      relations: ['usuario', 'ejemplar', 'ejemplar.libro'],
    });
  }

  async findOne(id: number): Promise<any> {
    try {
      // Intentar leer desde MongoDB (más rápido)
      const prestamoMongoDb = await this.prestamoReadModel.findOne(id);
      if (prestamoMongoDb) {
        return prestamoMongoDb;
      }
    } catch (error) {
      console.error('Error al leer de MongoDB, fallback a Oracle:', error);
    }

    // Fallback a Oracle si MongoDB falla o no tiene datos
    const prestamo = await this.prestamoRepository.findWithRelaciones(id);
    if (!prestamo) {
      throw new NotFoundException(`No se encontró un préstamo con el ID ${id}`);
    }
    return prestamo;
  }

  async findByUsuario(usuarioId: number): Promise<any[]> {
    try {
      // Intentar leer desde MongoDB (más rápido)
      const prestamosMongoDb =
        await this.prestamoReadModel.findByUsuario(usuarioId);
      if (prestamosMongoDb && prestamosMongoDb.length > 0) {
        return prestamosMongoDb;
      }
    } catch (error) {
      console.error('Error al leer de MongoDB, fallback a Oracle:', error);
    }

    // Fallback a Oracle si MongoDB falla o no tiene datos
    return this.prestamoRepository.findByUsuario(usuarioId);
  }

  async findByEjemplar(ejemplarId: number): Promise<any[]> {
    try {
      // Intentar leer desde MongoDB (más rápido)
      const prestamosMongoDb =
        await this.prestamoReadModel.findByEjemplar(ejemplarId);
      if (prestamosMongoDb && prestamosMongoDb.length > 0) {
        return prestamosMongoDb;
      }
    } catch (error) {
      console.error('Error al leer de MongoDB, fallback a Oracle:', error);
    }

    // Fallback a Oracle si MongoDB falla o no tiene datos
    return this.prestamoRepository.findByEjemplar(ejemplarId);
  }

  async findPrestamosActivos(): Promise<any[]> {
    try {
      // Intentar leer desde MongoDB (más rápido)
      const prestamosMongoDb =
        await this.prestamoReadModel.findPrestamosActivos();
      if (prestamosMongoDb && prestamosMongoDb.length > 0) {
        return prestamosMongoDb;
      }
    } catch (error) {
      console.error('Error al leer de MongoDB, fallback a Oracle:', error);
    }

    // Fallback a Oracle si MongoDB falla o no tiene datos
    return this.prestamoRepository.findPrestamosActivos();
  }

  async findPrestamosAtrasados(): Promise<any[]> {
    try {
      // Intentar leer desde MongoDB (más rápido)
      const prestamosMongoDb =
        await this.prestamoReadModel.findPrestamosAtrasados();
      if (prestamosMongoDb && prestamosMongoDb.length > 0) {
        return prestamosMongoDb;
      }
    } catch (error) {
      console.error('Error al leer de MongoDB, fallback a Oracle:', error);
    }

    // Fallback a Oracle si MongoDB falla o no tiene datos
    return this.prestamoRepository.findPrestamosAtrasados();
  }

  async findPrestamosActivosByUsuario(usuarioId: number): Promise<any[]> {
    try {
      // Intentar leer desde MongoDB (más rápido)
      const prestamosMongoDb =
        await this.prestamoReadModel.findPrestamosActivosByUsuario(usuarioId);
      if (prestamosMongoDb && prestamosMongoDb.length > 0) {
        return prestamosMongoDb;
      }
    } catch (error) {
      console.error('Error al leer de MongoDB, fallback a Oracle:', error);
    }

    // Fallback a Oracle si MongoDB falla o no tiene datos
    return this.prestamoRepository.findPrestamosActivosByUsuario(usuarioId);
  }

  async findPrestamosAtrasadosByUsuario(usuarioId: number): Promise<any[]> {
    try {
      // Intentar leer desde MongoDB (más rápido)
      const prestamosMongoDb =
        await this.prestamoReadModel.findPrestamosAtrasadosByUsuario(usuarioId);
      if (prestamosMongoDb && prestamosMongoDb.length > 0) {
        return prestamosMongoDb;
      }
    } catch (error) {
      console.error('Error al leer de MongoDB, fallback a Oracle:', error);
    }

    // Fallback a Oracle si MongoDB falla o no tiene datos
    return this.prestamoRepository.findPrestamosAtrasadosByUsuario(usuarioId);
  }

  async update(id: number, dto: UpdatePrestamoDto): Promise<Prestamo> {
    const actual = await this.buscarEnOracle(id);
    if (
      (dto.usuarioId !== undefined && dto.usuarioId !== actual.usuarioId) ||
      (dto.ejemplarId !== undefined && dto.ejemplarId !== actual.ejemplarId)
    ) {
      throw new BadRequestException(
        'El usuario y el ejemplar pertenecen al préstamo original',
      );
    }
    if (dto.estado === 'devuelto' || dto.fechaDevolucionReal != null) {
      if (
        dto.fechaPrestamo ||
        dto.fechaDevolucionPrevista ||
        (dto.estado && dto.estado !== 'devuelto')
      ) {
        throw new BadRequestException('Registra la devolución por separado');
      }
      return this.devolverPrestamo(id, {
        fechaDevolucionReal: dto.fechaDevolucionReal,
      });
    }
    const cambios: Partial<Prestamo> = {};
    if (dto.fechaPrestamo) cambios.fechaPrestamo = new Date(dto.fechaPrestamo);
    if (dto.fechaDevolucionPrevista) {
      cambios.fechaDevolucionPrevista = new Date(dto.fechaDevolucionPrevista);
    }
    if (dto.estado) cambios.estado = dto.estado;
    if (!Object.keys(cambios).length) return actual;
    await this.modificarAbierto(id, cambios);
    return this.publicarCambio(id, 'prestamo.updated');
  }

  private async modificarAbierto(id: number, cambios: Partial<Prestamo>) {
    const resultado = await this.prestamoRepository.update(
      { id, fechaDevolucionReal: IsNull(), estado: In(['activo', 'atrasado']) },
      cambios,
    );
    if (resultado.affected === 0) {
      await this.buscarEnOracle(id);
      throw new BadRequestException('Este préstamo ya ha sido devuelto');
    }
  }

  async devolverPrestamo(
    id: number,
    dto: DevolverPrestamoDto,
  ): Promise<Prestamo> {
    // Un único UPDATE deja a Oracle registrar el historial y liberar el ejemplar
    // en la misma operación. La condición evita dos devoluciones concurrentes.
    const fecha = dto.fechaDevolucionReal
      ? new Date(dto.fechaDevolucionReal)
      : new Date();
    if (Number.isNaN(fecha.getTime())) {
      throw new BadRequestException(
        'Formato de fecha inválido para fechaDevolucionReal',
      );
    }
    await this.modificarAbierto(id, { fechaDevolucionReal: fecha });
    return this.publicarCambio(id, 'prestamo.devuelto');
  }

  async remove(id: number): Promise<void> {
    const prestamo = await this.buscarEnOracle(id);
    if (prestamo.estado !== 'devuelto') {
      throw new ConflictException(
        'Devuelve el ejemplar antes de eliminar el préstamo',
      );
    }
    const { usuarioId, ejemplarId } = prestamo;
    await this.prestamoRepository.remove(prestamo);
    await this.eventBus.publish({
      name: 'prestamo.deleted',
      data: { id, usuarioId, ejemplarId },
      timestamp: new Date(),
      aggregateId: id,
    });
  }

  // Métodos adicionales para búsquedas optimizadas

  async findPrestamosPorVencer(diasMargen: number): Promise<any[]> {
    try {
      // Esta consulta es más eficiente en MongoDB
      return await this.prestamoReadModel.findPrestamosPorVencer(diasMargen);
    } catch (error) {
      console.error('Error al leer de MongoDB, fallback a Oracle:', error);

      // Fallback a Oracle (consulta menos eficiente)
      const hoy = new Date();
      const fechaLimite = new Date();
      fechaLimite.setDate(hoy.getDate() + diasMargen);

      return this.prestamoRepository
        .createQueryBuilder('prestamo')
        .where('prestamo.estado = :estado', { estado: 'activo' })
        .andWhere('prestamo.fechaDevolucionPrevista >= :hoy', { hoy })
        .andWhere('prestamo.fechaDevolucionPrevista <= :fechaLimite', {
          fechaLimite,
        })
        .leftJoinAndSelect('prestamo.usuario', 'usuario')
        .leftJoinAndSelect('prestamo.ejemplar', 'ejemplar')
        .leftJoinAndSelect('ejemplar.libro', 'libro')
        .orderBy('prestamo.fechaDevolucionPrevista', 'ASC')
        .getMany();
    }
  }

  async findPrestamosPorLibro(libroId: number): Promise<any[]> {
    try {
      // Esta consulta es más eficiente en MongoDB
      return await this.prestamoReadModel.findPrestamosPorLibro(libroId);
    } catch (error) {
      console.error('Error al leer de MongoDB, fallback a Oracle:', error);

      // Fallback a Oracle (consulta menos eficiente)
      return this.prestamoRepository
        .createQueryBuilder('prestamo')
        .leftJoinAndSelect('prestamo.ejemplar', 'ejemplar')
        .leftJoinAndSelect('ejemplar.libro', 'libro')
        .leftJoinAndSelect('prestamo.usuario', 'usuario')
        .where('libro.id = :libroId', { libroId })
        .orderBy('prestamo.fechaPrestamo', 'DESC')
        .getMany();
    }
  }

  async calcularEstadisticasPrestamos(): Promise<any> {
    try {
      // Esta operación es mucho más eficiente en MongoDB
      return await this.prestamoReadModel.calcularEstadisticasPrestamos();
    } catch (error) {
      console.error('Error al calcular estadísticas desde MongoDB:', error);

      // Fallback básico a Oracle
      const totalPrestamos = await this.prestamoRepository.count();
      const prestamosActivos = await this.prestamoRepository.count({
        where: { estado: 'activo' },
      });
      const prestamosAtrasados = await this.prestamoRepository.count({
        where: { estado: 'atrasado' },
      });
      const prestamosDevueltos = await this.prestamoRepository.count({
        where: { estado: 'devuelto' },
      });

      return {
        totalPrestamos,
        prestamosActivos,
        prestamosAtrasados,
        prestamosDevueltos,
        // Las estadísticas más complejas no se pueden calcular eficientemente en Oracle
        // así que las omitimos en el fallback
      };
    }
  }
}
