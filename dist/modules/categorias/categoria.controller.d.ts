import { CategoriaService } from './categoria.service';
import { CreateCategoriaDto } from './dto/create-categoria.dto';
import { UpdateCategoriaDto } from './dto/update-categoria.dto';
import { Categoria } from './entities/categoria.entity';
export declare class CategoriaController {
    private readonly categoriaService;
    constructor(categoriaService: CategoriaService);
    create(createCategoriaDto: CreateCategoriaDto): Promise<Categoria>;
    findAll(nombre?: string): Promise<Categoria[]>;
    findCategoriasPrincipales(): Promise<Categoria[]>;
    findWithJerarquia(): Promise<Categoria[]>;
    findOne(id: number): Promise<Categoria>;
    findSubcategorias(id: number): Promise<Categoria[]>;
    update(id: number, updateCategoriaDto: UpdateCategoriaDto): Promise<Categoria>;
    remove(id: number): Promise<void>;
}
