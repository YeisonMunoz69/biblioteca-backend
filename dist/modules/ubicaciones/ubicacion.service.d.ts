import { Ubicacion } from './entities/ubicacion.entity';
import { UbicacionRepository } from './repositories/ubicacion.repository';
import { CreateUbicacionDto } from './dto/create-ubicacion.dto';
import { UpdateUbicacionDto } from './dto/update-ubicacion.dto';
export declare class UbicacionService {
    private ubicacionRepository;
    constructor(ubicacionRepository: UbicacionRepository);
    create(createUbicacionDto: CreateUbicacionDto): Promise<Ubicacion>;
    findAll(): Promise<Ubicacion[]>;
    findOne(id: number): Promise<Ubicacion>;
    findByEdificio(edificio: string): Promise<Ubicacion[]>;
    findByPiso(piso: string): Promise<Ubicacion[]>;
    findBySeccion(seccion: string): Promise<Ubicacion[]>;
    update(id: number, updateUbicacionDto: UpdateUbicacionDto): Promise<Ubicacion>;
    remove(id: number): Promise<void>;
}
