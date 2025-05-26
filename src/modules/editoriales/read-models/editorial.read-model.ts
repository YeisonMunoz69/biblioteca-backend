import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { EditorialDocument } from '../schemas/editorial.schema';

@Injectable()
export class EditorialReadModel {
  constructor(
    @InjectModel(EditorialDocument.name)
    private editorialModel: Model<EditorialDocument>,
  ) {}

  async findAll(): Promise<EditorialDocument[]> {
    return this.editorialModel.find().exec();
  }

  async findOne(id: number): Promise<EditorialDocument> {
    return this.editorialModel.findOne({ id }).exec();
  }

  async findByNombre(nombre: string): Promise<EditorialDocument[]> {
    return this.editorialModel
      .find({ $text: { $search: nombre } })
      .sort({ score: { $meta: 'textScore' } })
      .exec();
  }

  async findByPais(pais: string): Promise<EditorialDocument[]> {
    return this.editorialModel.find({ pais: new RegExp(pais, 'i') }).exec();
  }

  async findWithLibros(): Promise<EditorialDocument[]> {
    return this.editorialModel
      .find({ 'estadisticas.totalLibros': { $gt: 0 } })
      .exec();
  }

  async getEditorialesPopulares(
    limit: number = 10,
  ): Promise<EditorialDocument[]> {
    return this.editorialModel
      .find()
      .sort({ 'estadisticas.totalLibros': -1 })
      .limit(limit)
      .exec();
  }

  async search(query: string): Promise<EditorialDocument[]> {
    return this.editorialModel
      .find({ $text: { $search: query } })
      .sort({ score: { $meta: 'textScore' } })
      .limit(20)
      .exec();
  }
}
