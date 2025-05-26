import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { EjemplarDocument } from '../schemas/ejemplar.schema';

@Injectable()
export class EjemplarReadModel {
  constructor(
    @InjectModel(EjemplarDocument.name)
    private ejemplarModel: Model<EjemplarDocument>,
  ) {}

  async findAll(): Promise<EjemplarDocument[]> {
    return this.ejemplarModel.find().exec();
  }

  async findOne(id: number): Promise<EjemplarDocument> {
    return this.ejemplarModel.findOne({ id }).exec();
  }

  async findByLibro(libroId: number): Promise<EjemplarDocument[]> {
    return this.ejemplarModel.find({ libroId }).exec();
  }

  async findByEstado(estado: string): Promise<EjemplarDocument[]> {
    return this.ejemplarModel.find({ estado }).exec();
  }

  async findByUbicacion(ubicacionId: number): Promise<EjemplarDocument[]> {
    return this.ejemplarModel.find({ ubicacionId }).exec();
  }

  async findDisponiblesByLibro(libroId: number): Promise<EjemplarDocument[]> {
    return this.ejemplarModel.find({ libroId, estado: 'disponible' }).exec();
  }

  async findWithRelaciones(id: number): Promise<EjemplarDocument> {
    return this.ejemplarModel.findOne({ id }).exec();
  }

  async countByLibro(libroId: number): Promise<any> {
    const result = await this.ejemplarModel.aggregate([
      { $match: { libroId } },
      {
        $group: {
          _id: '$estado',
          count: { $sum: 1 },
        },
      },
    ]);

    // Transformar el resultado en un objeto más amigable
    const counts = {
      total: 0,
      disponibles: 0,
      prestados: 0,
      enReparacion: 0,
    };

    result.forEach((item) => {
      if (item._id === 'disponible') counts.disponibles = item.count;
      if (item._id === 'prestado') counts.prestados = item.count;
      if (item._id === 'en reparación') counts.enReparacion = item.count;
      counts.total += item.count;
    });

    return counts;
  }

  async findMasPrestados(limit: number = 10): Promise<EjemplarDocument[]> {
    return this.ejemplarModel
      .find()
      .sort({ 'estadisticas.vecesPrestado': -1 })
      .limit(limit)
      .exec();
  }

  async search(query: string): Promise<EjemplarDocument[]> {
    return this.ejemplarModel
      .find({ $text: { $search: query } })
      .sort({ score: { $meta: 'textScore' } })
      .limit(20)
      .exec();
  }
}
