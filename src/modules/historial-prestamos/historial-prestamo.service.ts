import { Injectable, NotFoundException } from '@nestjs/common';
import { HistorialPrestamoRepository } from './repositories/historial-prestamo.repository';
import { HistorialPrestamoFilterDto } from './dto/historial-prestamo-filter.dto';
import { Between } from 'typeorm';
import { EventBusService } from '../../common/events/event-bus.service';
import { HistorialPrestamoReadModel } from './read-models/historial-prestamo.read-model';

@Injectable()
export class HistorialPrestamoService {
  constructor(
    private historialRepository: HistorialPrestamoRepository,
    private historialReadModel: HistorialPrestamoReadModel,
    private eventBus: EventBusService,
  ) {}

  async findAll(): Promise<any[]> {
    try {
      // Intentar leer desde MongoDB (más rápido)
      const historialesMongoDb = await this.historialReadModel.findAll();
      if (historialesMongoDb && historialesMongoDb.length > 0) {
        return historialesMongoDb;
      }
    } catch (error) {
      console.error('Error al leer de MongoDB, fallback a Oracle:', error);
    }

    // Fallback a Oracle si MongoDB falla o no tiene datos
    return this.historialRepository.find({
      order: { fechaCambio: 'DESC' },
      relations: ['prestamo'],
    });
  }

  async findOne(id: number): Promise<any> {
    try {
      // Intentar leer desde MongoDB (más rápido)
      const historialMongoDb = await this.historialReadModel.findOne(id);
      if (historialMongoDb) {
        return historialMongoDb;
      }
    } catch (error) {
      console.error('Error al leer de MongoDB, fallback a Oracle:', error);
    }

    // Fallback a Oracle si MongoDB falla o no tiene datos
    const historial = await this.historialRepository.findWithRelaciones(id);
    if (!historial) {
      throw new NotFoundException(
        `No se encontró un registro de historial con el ID ${id}`,
      );
    }
    return historial;
  }

  async findByPrestamo(prestamoId: number): Promise<any[]> {
    try {
      // Intentar leer desde MongoDB (más rápido)
      const historialesMongoDb =
        await this.historialReadModel.findByPrestamo(prestamoId);
      if (historialesMongoDb && historialesMongoDb.length > 0) {
        return historialesMongoDb;
      }
    } catch (error) {
      console.error('Error al leer de MongoDB, fallback a Oracle:', error);
    }

    // Fallback a Oracle si MongoDB falla o no tiene datos
    return this.historialRepository.findByPrestamo(prestamoId);
  }

  async findByUsuario(usuarioId: number): Promise<any[]> {
    try {
      // Intentar leer desde MongoDB (más rápido)
      const historialesMongoDb =
        await this.historialReadModel.findByUsuario(usuarioId);
      if (historialesMongoDb && historialesMongoDb.length > 0) {
        return historialesMongoDb;
      }
    } catch (error) {
      console.error('Error al leer de MongoDB, fallback a Oracle:', error);
    }

    // Fallback a Oracle si MongoDB falla o no tiene datos
    return this.historialRepository.findByUsuario(usuarioId);
  }

  async findByEjemplar(ejemplarId: number): Promise<any[]> {
    try {
      // Intentar leer desde MongoDB (más rápido)
      const historialesMongoDb =
        await this.historialReadModel.findByEjemplar(ejemplarId);
      if (historialesMongoDb && historialesMongoDb.length > 0) {
        return historialesMongoDb;
      }
    } catch (error) {
      console.error('Error al leer de MongoDB, fallback a Oracle:', error);
    }

    // Fallback a Oracle si MongoDB falla o no tiene datos
    return this.historialRepository.findByEjemplar(ejemplarId);
  }

  async findWithFilters(filterDto: HistorialPrestamoFilterDto): Promise<any[]> {
    try {
      // Intentar leer desde MongoDB (más rápido)
      const historialesMongoDb =
        await this.historialReadModel.findWithFilters(filterDto);
      if (historialesMongoDb && historialesMongoDb.length > 0) {
        return historialesMongoDb;
      }
    } catch (error) {
      console.error('Error al leer de MongoDB, fallback a Oracle:', error);
    }

    // Fallback a Oracle si MongoDB falla o no tiene datos
    const { prestamoId, usuarioId, ejemplarId, fechaDesde, fechaHasta } =
      filterDto;

    // Construir el objeto de condiciones para la consulta
    const where: any = {};

    if (prestamoId) {
      where.prestamoId = prestamoId;
    }

    if (usuarioId) {
      where.usuarioId = usuarioId;
    }

    if (ejemplarId) {
      where.ejemplarId = ejemplarId;
    }

    // Filtrar por rango de fechas si se proporcionan
    if (fechaDesde && fechaHasta) {
      where.fechaCambio = Between(new Date(fechaDesde), new Date(fechaHasta));
    } else if (fechaDesde) {
      where.fechaCambio = Between(new Date(fechaDesde), new Date());
    }

    return this.historialRepository.find({
      where,
      order: { fechaCambio: 'DESC' },
      relations: ['prestamo'],
    });
  }

  // Métodos adicionales para consultas optimizadas

  async findByLibro(libroId: number): Promise<any[]> {
    try {
      // Esta consulta es más eficiente en MongoDB
      return this.historialReadModel.findByLibro(libroId);
    } catch (error) {
      console.error('Error al leer de MongoDB:', error);

      // No hay un fallback simple para esta consulta en Oracle
      return [];
    }
  }

  async findByTipoTransaccion(tipo: string): Promise<any[]> {
    try {
      // Esta consulta es más eficiente en MongoDB
      return this.historialReadModel.findByTipoTransaccion(tipo);
    } catch (error) {
      console.error('Error al leer de MongoDB:', error);

      // No hay un fallback simple para esta consulta en Oracle
      return [];
    }
  }

  async getEstadisticasCambiosEstado(): Promise<any> {
    try {
      // Esta consulta es más eficiente en MongoDB
      return this.historialReadModel.getEstadisticasCambiosEstado();
    } catch (error) {
      console.error('Error al leer de MongoDB:', error);

      // No hay un fallback simple para esta consulta en Oracle
      return [];
    }
  }

  async getEstadisticasPorMes(anio: number): Promise<any> {
    try {
      // Esta consulta es más eficiente en MongoDB
      return this.historialReadModel.getEstadisticasPorMes(anio);
    } catch (error) {
      console.error('Error al leer de MongoDB:', error);

      // No hay un fallback simple para esta consulta en Oracle
      return [];
    }
  }
}
