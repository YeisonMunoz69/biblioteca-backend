import { LibroService } from './libro.service';
import { CreateLibroDto } from './dto/create-libro.dto';
import { UpdateLibroDto } from './dto/update-libro.dto';
import { Libro } from './entities/libro.entity';
export declare class LibroController {
    private readonly libroService;
    constructor(libroService: LibroService);
    create(createLibroDto: CreateLibroDto): Promise<Libro>;
    findAll(titulo?: string, idioma?: string): Promise<any[]>;
    search(query: string): Promise<any[]>;
    findLibrosConEjemplaresDisponibles(): Promise<any[]>;
    findLibrosPopulares(): Promise<any[]>;
    findByISBN(isbn: string): Promise<any>;
    findByAutor(autorId: number): Promise<any[]>;
    findByCategoria(categoriaId: number): Promise<any[]>;
    findOne(id: number): Promise<any>;
    update(id: number, updateLibroDto: UpdateLibroDto): Promise<Libro>;
    remove(id: number): Promise<void>;
}
