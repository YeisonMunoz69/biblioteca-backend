import { Editorial } from './entities/editorial.entity';
import { EditorialRepository } from './repositories/editorial.repository';
import { CreateEditorialDto } from './dto/create-editorial.dto';
import { UpdateEditorialDto } from './dto/update-editorial.dto';
import { EventBusService } from '../../common/events/event-bus.service';
import { EditorialReadModel } from './read-models/editorial.read-model';
export declare class EditorialService {
    private editorialRepository;
    private editorialReadModel;
    private eventBus;
    constructor(editorialRepository: EditorialRepository, editorialReadModel: EditorialReadModel, eventBus: EventBusService);
    create(createEditorialDto: CreateEditorialDto): Promise<Editorial>;
    findAll(): Promise<any[]>;
    findOne(id: number): Promise<any>;
    findWithLibros(): Promise<any[]>;
    findByNombre(nombre: string): Promise<any[]>;
    update(id: number, updateEditorialDto: UpdateEditorialDto): Promise<Editorial>;
    remove(id: number): Promise<void>;
    getEditorialesPopulares(limit?: number): Promise<any[]>;
    search(query: string): Promise<any[]>;
}
