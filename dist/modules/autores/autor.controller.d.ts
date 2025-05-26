import { AutorService } from './autor.service';
import { CreateAutorDto } from './dto/create-autor.dto';
import { UpdateAutorDto } from './dto/update-autor.dto';
import { Autor } from './entities/autor.entity';
import { AutorReadModel } from './read-models/autor.read-model';
export declare class AutorController {
    private readonly autorService;
    private readonly autorReadModel;
    constructor(autorService: AutorService, autorReadModel: AutorReadModel);
    create(createAutorDto: CreateAutorDto): Promise<Autor>;
    findAll(nombre?: string, apellido?: string, nacionalidad?: string): Promise<Autor[]>;
    findWithLibros(): Promise<Autor[]>;
    findOne(id: number): Promise<Autor>;
    search(query: string): Promise<any[]>;
    getTopAutores(limit?: number): Promise<any[]>;
    update(id: number, updateAutorDto: UpdateAutorDto): Promise<Autor>;
    remove(id: number): Promise<void>;
}
