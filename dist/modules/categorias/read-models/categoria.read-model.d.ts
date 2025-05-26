import { Model } from 'mongoose';
import { CategoriaDocument } from '../schemas/categoria.schema';
export declare class CategoriaReadModel {
    private categoriaModel;
    constructor(categoriaModel: Model<CategoriaDocument>);
    findAll(): Promise<CategoriaDocument[]>;
    findOne(id: number): Promise<CategoriaDocument>;
    findCategoriasPrincipales(): Promise<CategoriaDocument[]>;
    findSubcategorias(categoriaId: number): Promise<CategoriaDocument[]>;
    findWithJerarquia(): Promise<CategoriaDocument[]>;
    search(query: string): Promise<CategoriaDocument[]>;
    findCategoriasPopulares(limit?: number): Promise<CategoriaDocument[]>;
    getRutaCompleta(categoriaId: number): Promise<string>;
}
