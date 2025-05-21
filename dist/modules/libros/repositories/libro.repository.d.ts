import { DataSource, Repository } from 'typeorm';
import { Libro } from '../entities/libro.entity';
export declare class LibroRepository extends Repository<Libro> {
    private dataSource;
    constructor(dataSource: DataSource);
    findByTitulo(titulo: string): Promise<Libro[]>;
    findByISBN(isbn: string): Promise<Libro>;
    findByIdioma(idioma: string): Promise<Libro[]>;
    findByAutor(autorId: number): Promise<Libro[]>;
    findByCategoria(categoriaId: number): Promise<Libro[]>;
    findByEditorial(editorialId: number): Promise<Libro[]>;
    findWithRelaciones(id: number): Promise<Libro>;
}
