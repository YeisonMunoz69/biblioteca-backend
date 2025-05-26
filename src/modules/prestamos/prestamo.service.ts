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
import { EventBusService } from '../../common/events/event-bus.service';
import { PrestamoReadModel } from './read-models/prestamo.read-model';

@Injectable()
export class PrestamoService {
  constructor(
    private prestamoRepository: PrestamoRepository,
    private ejemplarRepository: EjemplarRepository,
    private prestamoReadModel: PrestamoReadModel,
    private eventBus: EventBusService,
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

    // Guardar el préstamo en Oracle
    const prestamoCreado = await this.prestamoRepository.save(prestamo);

    // Publicar evento para sincronización con MongoDB
    await this.eventBus.publish({
      name: 'prestamo.created',
      data: { id: prestamoCreado.id },
      timestamp: new Date(),
      aggregateId: prestamoCreado.id,
    });

    return prestamoCreado;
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

    // Guardar en Oracle
    const prestamoActualizado = await this.prestamoRepository.save(prestamo);

    // Publicar evento para sincronización con MongoDB
    await this.eventBus.publish({
      name: 'prestamo.updated',
      data: { id: prestamoActualizado.id },
      timestamp: new Date(),
      aggregateId: prestamoActualizado.id,
    });

    return prestamoActualizado;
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

    // Guardar el préstamo actualizado en Oracle
    const prestamoActualizado = await this.prestamoRepository.save(prestamo);

    // Publicar evento para sincronización con MongoDB
    await this.eventBus.publish({
      name: 'prestamo.devuelto',
      data: { id: prestamoActualizado.id },
      timestamp: new Date(),
      aggregateId: prestamoActualizado.id,
    });

    return prestamoActualizado;
  }

  async remove(id: number): Promise<void> {
    const prestamo = await this.findOne(id);
    await this.prestamoRepository.remove(prestamo);

    // Publicar evento para sincronización con MongoDB
    await this.eventBus.publish({
      name: 'prestamo.deleted',
      data: { id },
      timestamp: new Date(),
      aggregateId: id,
    });
  }

  // Métodos adicionales para búsquedas optimizadas

  async findPrestamosPorVencer(diasMargen: number): Promise<any[]> {
    try {
      // Esta consulta es más eficiente en MongoDB
      return this.prestamoReadModel.findPrestamosPorVencer(diasMargen);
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
      return this.prestamoReadModel.findPrestamosPorLibro(libroId);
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
      return this.prestamoReadModel.calcularEstadisticasPrestamos();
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
