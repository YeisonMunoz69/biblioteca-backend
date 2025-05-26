import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { UbicacionDocument } from '../schemas/ubicacion.schema';

@Injectable()
export class UbicacionReadModel {
  constructor(
    @InjectModel(UbicacionDocument.name)
    private ubicacionModel: Model<UbicacionDocument>,
  ) {}

  async findAll(): Promise<UbicacionDocument[]> {
    return this.ubicacionModel.find().exec();
  }

  async findOne(id: number): Promise<UbicacionDocument> {
    return this.ubicacionModel.findOne({ id }).exec();
  }

  async findByEdificio(edificio: string): Promise<UbicacionDocument[]> {
    return this.ubicacionModel
      .find({ edificio: new RegExp(edificio, 'i') })
      .exec();
  }

  async findByPiso(piso: string): Promise<UbicacionDocument[]> {
    return this.ubicacionModel.find({ piso: new RegExp(piso, 'i') }).exec();
  }

  async findBySeccion(seccion: string): Promise<UbicacionDocument[]> {
    return this.ubicacionModel
      .find({ seccion: new RegExp(seccion, 'i') })
      .exec();
  }

  async findByEstanteria(estanteria: string): Promise<UbicacionDocument[]> {
    return this.ubicacionModel
      .find({ estanteria: new RegExp(estanteria, 'i') })
      .exec();
  }

  async search(query: string): Promise<UbicacionDocument[]> {
    return this.ubicacionModel
      .find({ $text: { $search: query } })
      .sort({ score: { $meta: 'textScore' } })
      .limit(20)
      .exec();
  }

  async getUbicacionesConMasEjemplares(
    limit: number = 10,
  ): Promise<UbicacionDocument[]> {
    return this.ubicacionModel
      .find()
      .sort({ 'estadisticas.totalEjemplares': -1 })
      .limit(limit)
      .exec();
  }

  async getUbicacionesConMasDisponibilidad(): Promise<UbicacionDocument[]> {
    return this.ubicacionModel
      .find({ 'estadisticas.ejemplaresDisponibles': { $gt: 0 } })
      .sort({ 'estadisticas.ejemplaresDisponibles': -1 })
      .limit(10)
      .exec();
  }

  async getEstadisticasPorEdificio(): Promise<any[]> {
    return this.ubicacionModel
      .aggregate([
        {
          $group: {
            _id: '$edificio',
            totalEjemplares: { $sum: '$estadisticas.totalEjemplares' },
            ejemplaresDisponibles: {
              $sum: '$estadisticas.ejemplaresDisponibles',
            },
            ejemplaresPrestados: { $sum: '$estadisticas.ejemplaresPrestados' },
            ejemplaresEnReparacion: {
              $sum: '$estadisticas.ejemplaresEnReparacion',
            },
            count: { $sum: 1 },
          },
        },
        { $sort: { totalEjemplares: -1 } },
      ])
      .exec();
  }
}
