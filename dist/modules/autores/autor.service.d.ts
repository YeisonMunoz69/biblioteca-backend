import { Autor } from './entities/autor.entity';
import { AutorRepository } from './repositories/autor.repository';
import { CreateAutorDto } from './dto/create-autor.dto';
import { UpdateAutorDto } from './dto/update-autor.dto';
export declare class AutorService {
    private autorRepository;
    constructor(autorRepository: AutorRepository);
    create(createAutorDto: CreateAutorDto): Promise<Autor>;
    findAll(): Promise<Autor[]>;
    findOne(id: number): Promise<Autor>;
    findByNombre(nombre: string, apellido: string): Promise<Autor[]>;
    findByNacionalidad(nacionalidad: string): Promise<Autor[]>;
    findWithLibros(): Promise<Autor[]>;
    update(id: number, updateAutorDto: UpdateAutorDto): Promise<Autor>;
    remove(id: number): Promise<void>;
}
