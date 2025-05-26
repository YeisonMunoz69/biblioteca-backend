import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { HistorialPrestamoDocument } from '../schemas/historial-prestamo.schema';
import { HistorialPrestamoFilterDto } from '../dto/historial-prestamo-filter.dto';

@Injectable()
export class HistorialPrestamoReadModel {
  constructor(
    @InjectModel(HistorialPrestamoDocument.name)
    private historialModel: Model<HistorialPrestamoDocument>,
  ) {}

  async findAll(): Promise<HistorialPrestamoDocument[]> {
    return this.historialModel.find().sort({ fechaCambio: -1 }).exec();
  }

  async findOne(id: number): Promise<HistorialPrestamoDocument> {
    return this.historialModel.findOne({ id }).exec();
  }

  async findByPrestamo(
    prestamoId: number,
  ): Promise<HistorialPrestamoDocument[]> {
    return this.historialModel
      .find({ prestamoId })
      .sort({ fechaCambio: -1 })
      .exec();
  }

  async findByUsuario(usuarioId: number): Promise<HistorialPrestamoDocument[]> {
    return this.historialModel
      .find({ usuarioId })
      .sort({ fechaCambio: -1 })
      .exec();
  }

  async findByEjemplar(
    ejemplarId: number,
  ): Promise<HistorialPrestamoDocument[]> {
    return this.historialModel
      .find({ ejemplarId })
      .sort({ fechaCambio: -1 })
      .exec();
  }

  async findByLibro(libroId: number): Promise<HistorialPrestamoDocument[]> {
    return this.historialModel
      .find({ 'ejemplar.libro.id': libroId })
      .sort({ fechaCambio: -1 })
      .exec();
  }

  async findWithFilters(
    filterDto: HistorialPrestamoFilterDto,
  ): Promise<HistorialPrestamoDocument[]> {
    const { prestamoId, usuarioId, ejemplarId, fechaDesde, fechaHasta } =
      filterDto;

    const query: any = {};

    if (prestamoId) {
      query.prestamoId = prestamoId;
    }

    if (usuarioId) {
      query.usuarioId = usuarioId;
    }

    if (ejemplarId) {
      query.ejemplarId = ejemplarId;
    }

    if (fechaDesde || fechaHasta) {
      query.fechaCambio = {};

      if (fechaDesde) {
        query.fechaCambio.$gte = new Date(fechaDesde);
      }

      if (fechaHasta) {
        query.fechaCambio.$lte = new Date(fechaHasta);
      }
    }

    return this.historialModel.find(query).sort({ fechaCambio: -1 }).exec();
  }

  async findByTipoTransaccion(
    tipo: string,
  ): Promise<HistorialPrestamoDocument[]> {
    return this.historialModel
      .find({ tipoTransaccion: tipo })
      .sort({ fechaCambio: -1 })
      .exec();
  }

  async getEstadisticasCambiosEstado(): Promise<any> {
    return this.historialModel
      .aggregate([
        {
          $group: {
            _id: {
              estadoAnterior: '$estadoAnterior',
              estadoNuevo: '$estadoNuevo',
            },
            count: { $sum: 1 },
          },
        },
        { $sort: { count: -1 } },
      ])
      .exec();
  }

  async getEstadisticasPorMes(anio: number): Promise<any> {
    return this.historialModel
      .aggregate([
        {
          $match: {
            fechaCambio: {
              $gte: new Date(`${anio}-01-01`),
              $lte: new Date(`${anio}-12-31`),
            },
          },
        },
        {
          $group: {
            _id: { $month: '$fechaCambio' },
            count: { $sum: 1 },
            prestamos: {
              $sum: {
                $cond: [{ $eq: ['$tipoTransaccion', 'prestamo'] }, 1, 0],
              },
            },
            devoluciones: {
              $sum: {
                $cond: [{ $eq: ['$tipoTransaccion', 'devolucion'] }, 1, 0],
              },
            },
          },
        },
        { $sort: { _id: 1 } },
      ])
      .exec();
  }
}
