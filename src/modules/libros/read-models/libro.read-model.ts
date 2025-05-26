import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { LibroDocument } from '../schemas/libro.schema';

@Injectable()
export class LibroReadModel {
  constructor(
    @InjectModel(LibroDocument.name)
    private libroModel: Model<LibroDocument>,
  ) {}

  async findAll(): Promise<LibroDocument[]> {
    return this.libroModel.find().exec();
  }

  async findOne(id: number): Promise<LibroDocument> {
    return this.libroModel.findOne({ id }).exec();
  }

  async findByTitulo(titulo: string): Promise<LibroDocument[]> {
    return this.libroModel
      .find({ $text: { $search: titulo } })
      .sort({ score: { $meta: 'textScore' } })
      .exec();
  }

  async findByISBN(isbn: string): Promise<LibroDocument> {
    return this.libroModel.findOne({ isbn }).exec();
  }

  async findByIdioma(idioma: string): Promise<LibroDocument[]> {
    return this.libroModel.find({ idioma: new RegExp(idioma, 'i') }).exec();
  }

  async findByAutor(autorId: number): Promise<LibroDocument[]> {
    return this.libroModel.find({ 'autores.id': autorId }).exec();
  }

  async findByCategoria(categoriaId: number): Promise<LibroDocument[]> {
    return this.libroModel.find({ 'categorias.id': categoriaId }).exec();
  }

  async findByEditorial(editorialId: number): Promise<LibroDocument[]> {
    return this.libroModel.find({ editorialId }).exec();
  }

  async search(query: string): Promise<LibroDocument[]> {
    return this.libroModel
      .find({ $text: { $search: query } })
      .sort({ score: { $meta: 'textScore' } })
      .limit(20)
      .exec();
  }

  // Métodos específicos para búsquedas avanzadas que serían lentas en Oracle
  async findLibrosConEjemplaresDisponibles(): Promise<LibroDocument[]> {
    return this.libroModel
      .find({ 'estadisticas.disponibles': { $gt: 0 } })
      .exec();
  }

  async findLibrosPopulares(): Promise<LibroDocument[]> {
    return this.libroModel
      .find()
      .sort({ 'estadisticas.vecesPrestado': -1 })
      .limit(10)
      .exec();
  }

  async findLibrosPorRangoDeFechas(
    anioInicio: number,
    anioFin: number,
  ): Promise<LibroDocument[]> {
    return this.libroModel
      .find({
        anioPublicacion: { $gte: anioInicio, $lte: anioFin },
      })
      .exec();
  }
}
