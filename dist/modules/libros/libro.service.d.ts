import { Libro } from './entities/libro.entity';
import { LibroRepository } from './repositories/libro.repository';
import { CreateLibroDto } from './dto/create-libro.dto';
import { UpdateLibroDto } from './dto/update-libro.dto';
import { DataSource } from 'typeorm';
export declare class LibroService {
    private libroRepository;
    private dataSource;
    constructor(libroRepository: LibroRepository, dataSource: DataSource);
    create(createLibroDto: CreateLibroDto): Promise<Libro>;
    findAll(): Promise<Libro[]>;
    findOne(id: number): Promise<Libro>;
    findByTitulo(titulo: string): Promise<Libro[]>;
    findByISBN(isbn: string): Promise<Libro>;
    findByIdioma(idioma: string): Promise<Libro[]>;
    findByAutor(autorId: number): Promise<Libro[]>;
    findByCategoria(categoriaId: number): Promise<Libro[]>;
    update(id: number, updateLibroDto: UpdateLibroDto): Promise<Libro>;
    remove(id: number): Promise<void>;
}
