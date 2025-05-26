import { Ubicacion } from './entities/ubicacion.entity';
import { UbicacionRepository } from './repositories/ubicacion.repository';
import { CreateUbicacionDto } from './dto/create-ubicacion.dto';
import { UpdateUbicacionDto } from './dto/update-ubicacion.dto';
import { EventBusService } from '../../common/events/event-bus.service';
import { UbicacionReadModel } from './read-models/ubicacion.read-model';
export declare class UbicacionService {
    private ubicacionRepository;
    private ubicacionReadModel;
    private eventBus;
    constructor(ubicacionRepository: UbicacionRepository, ubicacionReadModel: UbicacionReadModel, eventBus: EventBusService);
    create(createUbicacionDto: CreateUbicacionDto): Promise<Ubicacion>;
    findAll(): Promise<any[]>;
    findOne(id: number): Promise<any>;
    findByEdificio(edificio: string): Promise<any[]>;
    findByPiso(piso: string): Promise<any[]>;
    findBySeccion(seccion: string): Promise<any[]>;
    update(id: number, updateUbicacionDto: UpdateUbicacionDto): Promise<Ubicacion>;
    remove(id: number): Promise<void>;
    search(query: string): Promise<any[]>;
    getUbicacionesConMasEjemplares(limit?: number): Promise<any[]>;
    getUbicacionesConMasDisponibilidad(): Promise<any[]>;
    getEstadisticasPorEdificio(): Promise<any[]>;
}
