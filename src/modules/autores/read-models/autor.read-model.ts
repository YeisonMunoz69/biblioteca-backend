import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { AutorDocument } from '../schemas/autor.schema';

@Injectable()
export class AutorReadModel {
  constructor(
    @InjectModel(AutorDocument.name)
    private autorModel: Model<AutorDocument>,
  ) {}

  async findAll(): Promise<AutorDocument[]> {
    return this.autorModel.find().exec();
  }

  async findOne(id: number): Promise<AutorDocument> {
    return this.autorModel.findOne({ id }).exec();
  }

  async findByNombre(
    nombre: string,
    apellido: string,
  ): Promise<AutorDocument[]> {
    return this.autorModel
      .find({
        $or: [
          { nombre: new RegExp(nombre, 'i') },
          { apellido: new RegExp(apellido, 'i') },
          { nombreCompleto: new RegExp(`${nombre} ${apellido}`, 'i') },
        ],
      })
      .exec();
  }

  async findByNacionalidad(nacionalidad: string): Promise<AutorDocument[]> {
    return this.autorModel
      .find({
        nacionalidad: new RegExp(nacionalidad, 'i'),
      })
      .exec();
  }

  async search(query: string): Promise<AutorDocument[]> {
    return this.autorModel
      .find({ $text: { $search: query } })
      .sort({ score: { $meta: 'textScore' } })
      .limit(20)
      .exec();
  }

  async findWithLibros(): Promise<AutorDocument[]> {
    return this.autorModel
      .find({ 'estadisticas.totalLibros': { $gt: 0 } })
      .exec();
  }

  async getTopAutores(limit: number = 5): Promise<AutorDocument[]> {
    return this.autorModel
      .find()
      .sort({ 'estadisticas.totalLibros': -1 })
      .limit(limit)
      .exec();
  }
}
