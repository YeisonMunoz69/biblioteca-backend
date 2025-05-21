import { DataSource, Repository } from 'typeorm';
import { Editorial } from '../entities/editorial.entity';
export declare class EditorialRepository extends Repository<Editorial> {
    private dataSource;
    constructor(dataSource: DataSource);
    findByNombre(nombre: string): Promise<Editorial[]>;
    findByPais(pais: string): Promise<Editorial[]>;
    findWithLibros(): Promise<Editorial[]>;
}
