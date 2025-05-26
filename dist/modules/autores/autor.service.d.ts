import { Autor } from './entities/autor.entity';
import { AutorRepository } from './repositories/autor.repository';
import { CreateAutorDto } from './dto/create-autor.dto';
import { UpdateAutorDto } from './dto/update-autor.dto';
import { EventBusService } from '../../common/events/event-bus.service';
import { AutorReadModel } from './read-models/autor.read-model';
export declare class AutorService {
    private autorRepository;
    private eventBus;
    private autorReadModel;
    constructor(autorRepository: AutorRepository, eventBus: EventBusService, autorReadModel: AutorReadModel);
    create(createAutorDto: CreateAutorDto): Promise<Autor>;
    findAll(): Promise<any[]>;
    findOne(id: number): Promise<any>;
    findByNombre(nombre: string, apellido: string): Promise<Autor[]>;
    findByNacionalidad(nacionalidad: string): Promise<Autor[]>;
    findWithLibros(): Promise<Autor[]>;
    update(id: number, updateAutorDto: UpdateAutorDto): Promise<Autor>;
    remove(id: number): Promise<void>;
}
