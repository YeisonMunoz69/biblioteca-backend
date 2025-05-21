import { AutorService } from './autor.service';
import { CreateAutorDto } from './dto/create-autor.dto';
import { UpdateAutorDto } from './dto/update-autor.dto';
import { Autor } from './entities/autor.entity';
export declare class AutorController {
    private readonly autorService;
    constructor(autorService: AutorService);
    create(createAutorDto: CreateAutorDto): Promise<Autor>;
    findAll(nombre?: string, apellido?: string, nacionalidad?: string): Promise<Autor[]>;
    findWithLibros(): Promise<Autor[]>;
    findOne(id: number): Promise<Autor>;
    update(id: number, updateAutorDto: UpdateAutorDto): Promise<Autor>;
    remove(id: number): Promise<void>;
}
