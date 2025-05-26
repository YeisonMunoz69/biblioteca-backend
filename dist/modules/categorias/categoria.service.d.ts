import { Categoria } from './entities/categoria.entity';
import { CategoriaRepository } from './repositories/categoria.repository';
import { CreateCategoriaDto } from './dto/create-categoria.dto';
import { UpdateCategoriaDto } from './dto/update-categoria.dto';
import { EventBusService } from '../../common/events/event-bus.service';
import { CategoriaReadModel } from './read-models/categoria.read-model';
export declare class CategoriaService {
    private categoriaRepository;
    private categoriaReadModel;
    private eventBus;
    constructor(categoriaRepository: CategoriaRepository, categoriaReadModel: CategoriaReadModel, eventBus: EventBusService);
    create(createCategoriaDto: CreateCategoriaDto): Promise<Categoria>;
    findAll(): Promise<any[]>;
    findOne(id: number): Promise<any>;
    findCategoriasPrincipales(): Promise<any[]>;
    findSubcategorias(categoriaId: number): Promise<any[]>;
    findWithJerarquia(): Promise<any[]>;
    update(id: number, updateCategoriaDto: UpdateCategoriaDto): Promise<Categoria>;
    remove(id: number): Promise<void>;
}
