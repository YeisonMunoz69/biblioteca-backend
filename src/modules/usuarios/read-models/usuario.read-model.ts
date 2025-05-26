import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { UsuarioDocument } from '../schemas/usuario.schema';

@Injectable()
export class UsuarioReadModel {
  constructor(
    @InjectModel(UsuarioDocument.name)
    private usuarioModel: Model<UsuarioDocument>,
  ) {}

  async findAll(): Promise<UsuarioDocument[]> {
    return this.usuarioModel.find().exec();
  }

  async findOne(id: number): Promise<UsuarioDocument> {
    return this.usuarioModel.findOne({ id: Number(id) }).exec();
  }

  async findByEmail(email: string): Promise<UsuarioDocument> {
    return this.usuarioModel.findOne({ email }).exec();
  }

  async findByTipoUsuario(tipoUsuario: string): Promise<UsuarioDocument[]> {
    return this.usuarioModel.find({ tipoUsuario }).exec();
  }

  async search(query: string): Promise<UsuarioDocument[]> {
    return this.usuarioModel
      .find({ $text: { $search: query } })
      .limit(20)
      .exec();
  }

  async findWithPrestamosActivos(): Promise<UsuarioDocument[]> {
    return this.usuarioModel
      .find({ 'estadisticas.prestamosActivos': { $gt: 0 } })
      .exec();
  }
}
