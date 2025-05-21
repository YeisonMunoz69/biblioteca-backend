import { UbicacionService } from './ubicacion.service';
import { CreateUbicacionDto } from './dto/create-ubicacion.dto';
import { UpdateUbicacionDto } from './dto/update-ubicacion.dto';
import { Ubicacion } from './entities/ubicacion.entity';
export declare class UbicacionController {
    private readonly ubicacionService;
    constructor(ubicacionService: UbicacionService);
    create(createUbicacionDto: CreateUbicacionDto): Promise<Ubicacion>;
    findAll(edificio?: string, piso?: string, seccion?: string): Promise<Ubicacion[]>;
    findOne(id: number): Promise<Ubicacion>;
    update(id: number, updateUbicacionDto: UpdateUbicacionDto): Promise<Ubicacion>;
    remove(id: number): Promise<void>;
}
