import { Model } from 'mongoose';
import { EditorialDocument } from '../schemas/editorial.schema';
export declare class EditorialReadModel {
    private editorialModel;
    constructor(editorialModel: Model<EditorialDocument>);
    findAll(): Promise<EditorialDocument[]>;
    findOne(id: number): Promise<EditorialDocument>;
    findByNombre(nombre: string): Promise<EditorialDocument[]>;
    findByPais(pais: string): Promise<EditorialDocument[]>;
    findWithLibros(): Promise<EditorialDocument[]>;
    getEditorialesPopulares(limit?: number): Promise<EditorialDocument[]>;
    search(query: string): Promise<EditorialDocument[]>;
}
