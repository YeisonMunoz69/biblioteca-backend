import { Model } from 'mongoose';
import { AutorDocument } from '../schemas/autor.schema';
export declare class AutorReadModel {
    private autorModel;
    constructor(autorModel: Model<AutorDocument>);
    findAll(): Promise<AutorDocument[]>;
    findOne(id: number): Promise<AutorDocument>;
    findByNombre(nombre: string, apellido: string): Promise<AutorDocument[]>;
    findByNacionalidad(nacionalidad: string): Promise<AutorDocument[]>;
    search(query: string): Promise<AutorDocument[]>;
    findWithLibros(): Promise<AutorDocument[]>;
    getTopAutores(limit?: number): Promise<AutorDocument[]>;
}
