import { Model } from 'mongoose';
import { UsuarioDocument } from '../schemas/usuario.schema';
export declare class UsuarioReadModel {
    private usuarioModel;
    constructor(usuarioModel: Model<UsuarioDocument>);
    findAll(): Promise<UsuarioDocument[]>;
    findOne(id: number): Promise<UsuarioDocument>;
    findByEmail(email: string): Promise<UsuarioDocument>;
    findByTipoUsuario(tipoUsuario: string): Promise<UsuarioDocument[]>;
    search(query: string): Promise<UsuarioDocument[]>;
    findWithPrestamosActivos(): Promise<UsuarioDocument[]>;
}
