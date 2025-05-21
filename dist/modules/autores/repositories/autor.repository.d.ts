import { DataSource, Repository } from 'typeorm';
import { Autor } from '../entities/autor.entity';
export declare class AutorRepository extends Repository<Autor> {
    private dataSource;
    constructor(dataSource: DataSource);
    findByNombre(nombre: string, apellido: string): Promise<Autor[]>;
    findByNacionalidad(nacionalidad: string): Promise<Autor[]>;
    findWithLibros(): Promise<Autor[]>;
}
