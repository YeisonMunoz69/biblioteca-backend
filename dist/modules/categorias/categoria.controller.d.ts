import { CategoriaService } from './categoria.service';
import { CreateCategoriaDto } from './dto/create-categoria.dto';
import { UpdateCategoriaDto } from './dto/update-categoria.dto';
import { Categoria } from './entities/categoria.entity';
import { CategoriaReadModel } from './read-models/categoria.read-model';
export declare class CategoriaController {
    private readonly categoriaService;
    private readonly categoriaReadModel;
    constructor(categoriaService: CategoriaService, categoriaReadModel: CategoriaReadModel);
    create(createCategoriaDto: CreateCategoriaDto): Promise<Categoria>;
    findAll(nombre?: string): Promise<Categoria[]>;
    findCategoriasPrincipales(): Promise<Categoria[]>;
    findWithJerarquia(): Promise<Categoria[]>;
    findOne(id: number): Promise<Categoria>;
    findSubcategorias(id: number): Promise<Categoria[]>;
    search(query: string): Promise<any[]>;
    findCategoriasPopulares(limit?: number): Promise<any[]>;
    getRutaCompleta(id: number): Promise<{
        ruta: string;
    }>;
    update(id: number, updateCategoriaDto: UpdateCategoriaDto): Promise<Categoria>;
    remove(id: number): Promise<void>;
}
