import { DataSource, Repository } from 'typeorm';
import { Categoria } from '../entities/categoria.entity';
export declare class CategoriaRepository extends Repository<Categoria> {
    private dataSource;
    constructor(dataSource: DataSource);
    findByNombre(nombre: string): Promise<Categoria[]>;
    findSubcategorias(categoriaId: number): Promise<Categoria[]>;
    findCategoriasPrincipales(): Promise<Categoria[]>;
    findWithJerarquia(): Promise<Categoria[]>;
}
