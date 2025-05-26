import { UbicacionService } from './ubicacion.service';
import { CreateUbicacionDto } from './dto/create-ubicacion.dto';
import { UpdateUbicacionDto } from './dto/update-ubicacion.dto';
import { Ubicacion } from './entities/ubicacion.entity';
import { UbicacionReadModel } from './read-models/ubicacion.read-model';
export declare class UbicacionController {
    private readonly ubicacionService;
    private readonly ubicacionReadModel;
    constructor(ubicacionService: UbicacionService, ubicacionReadModel: UbicacionReadModel);
    create(createUbicacionDto: CreateUbicacionDto): Promise<Ubicacion>;
    findAll(edificio?: string, piso?: string, seccion?: string): Promise<Ubicacion[]>;
    findOne(id: number): Promise<Ubicacion>;
    search(query: string): Promise<any[]>;
    getUbicacionesConMasEjemplares(limit?: number): Promise<any[]>;
    getUbicacionesConMasDisponibilidad(): Promise<any[]>;
    getEstadisticasPorEdificio(): Promise<any[]>;
    update(id: number, updateUbicacionDto: UpdateUbicacionDto): Promise<Ubicacion>;
    remove(id: number): Promise<void>;
}
