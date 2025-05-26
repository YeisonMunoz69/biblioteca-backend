import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CategoriaDocument } from '../schemas/categoria.schema';

@Injectable()
export class CategoriaReadModel {
  constructor(
    @InjectModel(CategoriaDocument.name)
    private categoriaModel: Model<CategoriaDocument>,
  ) {}

  async findAll(): Promise<CategoriaDocument[]> {
    return this.categoriaModel.find().exec();
  }

  async findOne(id: number): Promise<CategoriaDocument> {
    return this.categoriaModel.findOne({ id }).exec();
  }

  async findCategoriasPrincipales(): Promise<CategoriaDocument[]> {
    return this.categoriaModel.find({ nivel: 0 }).sort({ nombre: 1 }).exec();
  }

  async findSubcategorias(categoriaId: number): Promise<CategoriaDocument[]> {
    return this.categoriaModel
      .find({ categoriaPadreId: categoriaId })
      .sort({ nombre: 1 })
      .exec();
  }

  async findWithJerarquia(): Promise<CategoriaDocument[]> {
    // Obtener todas las categorías principales con sus subcategorías
    return this.categoriaModel.find({ nivel: 0 }).sort({ nombre: 1 }).exec();
  }

  async search(query: string): Promise<CategoriaDocument[]> {
    return this.categoriaModel
      .find({ $text: { $search: query } })
      .sort({ score: { $meta: 'textScore' } })
      .limit(20)
      .exec();
  }

  async findCategoriasPopulares(
    limit: number = 10,
  ): Promise<CategoriaDocument[]> {
    return this.categoriaModel
      .find()
      .sort({ 'estadisticas.totalLibros': -1 })
      .limit(limit)
      .exec();
  }

  async getRutaCompleta(categoriaId: number): Promise<string> {
    const categoria = await this.categoriaModel
      .findOne({ id: categoriaId })
      .exec();
    return categoria?.rutaCompleta || '';
  }
}
