import { LibroService } from './libro.service';
import { CreateLibroDto } from './dto/create-libro.dto';
import { UpdateLibroDto } from './dto/update-libro.dto';
import { Libro } from './entities/libro.entity';
export declare class LibroController {
    private readonly libroService;
    constructor(libroService: LibroService);
    create(createLibroDto: CreateLibroDto): Promise<Libro>;
    findAll(titulo?: string, idioma?: string): Promise<Libro[]>;
    findByISBN(isbn: string): Promise<Libro>;
    findByAutor(autorId: number): Promise<Libro[]>;
    findByCategoria(categoriaId: number): Promise<Libro[]>;
    findOne(id: number): Promise<Libro>;
    update(id: number, updateLibroDto: UpdateLibroDto): Promise<Libro>;
    remove(id: number): Promise<void>;
}
