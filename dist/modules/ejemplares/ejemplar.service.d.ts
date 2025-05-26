import { Ejemplar } from './entities/ejemplar.entity';
import { EjemplarRepository } from './repositories/ejemplar.repository';
import { CreateEjemplarDto } from './dto/create-ejemplar.dto';
import { UpdateEjemplarDto } from './dto/update-ejemplar.dto';
import { EventBusService } from '../../common/events/event-bus.service';
import { EjemplarReadModel } from './read-models/ejemplar.read-model';
export declare class EjemplarService {
    private ejemplarRepository;
    private ejemplarReadModel;
    private eventBus;
    constructor(ejemplarRepository: EjemplarRepository, ejemplarReadModel: EjemplarReadModel, eventBus: EventBusService);
    create(createEjemplarDto: CreateEjemplarDto): Promise<Ejemplar>;
    findAll(): Promise<any[]>;
    findOne(id: number): Promise<any>;
    findByLibro(libroId: number): Promise<any[]>;
    findByEstado(estado: string): Promise<any[]>;
    findDisponiblesByLibro(libroId: number): Promise<any[]>;
    update(id: number, updateEjemplarDto: UpdateEjemplarDto): Promise<Ejemplar>;
    cambiarEstado(id: number, nuevoEstado: string): Promise<Ejemplar>;
    remove(id: number): Promise<void>;
    countByLibro(libroId: number): Promise<any>;
    findMasPrestados(limit?: number): Promise<any[]>;
    search(query: string): Promise<any[]>;
}
