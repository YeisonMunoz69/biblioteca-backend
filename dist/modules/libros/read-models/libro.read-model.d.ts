import { Model } from 'mongoose';
import { LibroDocument } from '../schemas/libro.schema';
export declare class LibroReadModel {
    private libroModel;
    constructor(libroModel: Model<LibroDocument>);
    findAll(): Promise<LibroDocument[]>;
    findOne(id: number): Promise<LibroDocument>;
    findByTitulo(titulo: string): Promise<LibroDocument[]>;
    findByISBN(isbn: string): Promise<LibroDocument>;
    findByIdioma(idioma: string): Promise<LibroDocument[]>;
    findByAutor(autorId: number): Promise<LibroDocument[]>;
    findByCategoria(categoriaId: number): Promise<LibroDocument[]>;
    findByEditorial(editorialId: number): Promise<LibroDocument[]>;
    search(query: string): Promise<LibroDocument[]>;
    findLibrosConEjemplaresDisponibles(): Promise<LibroDocument[]>;
    findLibrosPopulares(): Promise<LibroDocument[]>;
    findLibrosPorRangoDeFechas(anioInicio: number, anioFin: number): Promise<LibroDocument[]>;
}
