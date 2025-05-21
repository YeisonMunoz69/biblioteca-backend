import { DataSource, Repository } from 'typeorm';
import { Ubicacion } from '../entities/ubicacion.entity';
export declare class UbicacionRepository extends Repository<Ubicacion> {
    private dataSource;
    constructor(dataSource: DataSource);
    findByEdificio(edificio: string): Promise<Ubicacion[]>;
    findByPiso(piso: string): Promise<Ubicacion[]>;
    findBySeccion(seccion: string): Promise<Ubicacion[]>;
    findByEstanteria(estanteria: string): Promise<Ubicacion[]>;
}
