import { Libro } from './entities/libro.entity';
import { LibroRepository } from './repositories/libro.repository';
import { CreateLibroDto } from './dto/create-libro.dto';
import { UpdateLibroDto } from './dto/update-libro.dto';
import { EventBusService } from '../../common/events/event-bus.service';
import { LibroReadModel } from './read-models/libro.read-model';
import { DataSource } from 'typeorm';
export declare class LibroService {
    private libroRepository;
    private libroReadModel;
    private dataSource;
    private eventBus;
    constructor(libroRepository: LibroRepository, libroReadModel: LibroReadModel, dataSource: DataSource, eventBus: EventBusService);
    create(createLibroDto: CreateLibroDto): Promise<Libro>;
    findAll(): Promise<any[]>;
    findOne(id: number): Promise<any>;
    findByTitulo(titulo: string): Promise<any[]>;
    findByISBN(isbn: string): Promise<any>;
    findByIdioma(idioma: string): Promise<any[]>;
    findByAutor(autorId: number): Promise<any[]>;
    findByCategoria(categoriaId: number): Promise<any[]>;
    update(id: number, updateLibroDto: UpdateLibroDto): Promise<Libro>;
    remove(id: number): Promise<void>;
    findLibrosConEjemplaresDisponibles(): Promise<any[]>;
    findLibrosPopulares(): Promise<any[]>;
    searchLibros(query: string): Promise<any[]>;
}
