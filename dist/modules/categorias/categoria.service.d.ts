import { Categoria } from './entities/categoria.entity';
import { CategoriaRepository } from './repositories/categoria.repository';
import { CreateCategoriaDto } from './dto/create-categoria.dto';
import { UpdateCategoriaDto } from './dto/update-categoria.dto';
export declare class CategoriaService {
    private categoriaRepository;
    constructor(categoriaRepository: CategoriaRepository);
    create(createCategoriaDto: CreateCategoriaDto): Promise<Categoria>;
    findAll(): Promise<Categoria[]>;
    findOne(id: number): Promise<Categoria>;
    findCategoriasPrincipales(): Promise<Categoria[]>;
    findSubcategorias(categoriaId: number): Promise<Categoria[]>;
    findWithJerarquia(): Promise<Categoria[]>;
    update(id: number, updateCategoriaDto: UpdateCategoriaDto): Promise<Categoria>;
    remove(id: number): Promise<void>;
}
