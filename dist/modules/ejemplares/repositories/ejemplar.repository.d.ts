import { DataSource, Repository } from 'typeorm';
import { Ejemplar } from '../entities/ejemplar.entity';
export declare class EjemplarRepository extends Repository<Ejemplar> {
    private dataSource;
    constructor(dataSource: DataSource);
    findByLibro(libroId: number): Promise<Ejemplar[]>;
    findByEstado(estado: string): Promise<Ejemplar[]>;
    findDisponiblesByLibro(libroId: number): Promise<Ejemplar[]>;
    findByUbicacion(ubicacionId: number): Promise<Ejemplar[]>;
    findWithRelaciones(id: number): Promise<Ejemplar>;
}
