import { Editorial } from './entities/editorial.entity';
import { EditorialRepository } from './repositories/editorial.repository';
import { CreateEditorialDto } from './dto/create-editorial.dto';
import { UpdateEditorialDto } from './dto/update-editorial.dto';
export declare class EditorialService {
    private editorialRepository;
    constructor(editorialRepository: EditorialRepository);
    create(createEditorialDto: CreateEditorialDto): Promise<Editorial>;
    findAll(): Promise<Editorial[]>;
    findOne(id: number): Promise<Editorial>;
    findWithLibros(): Promise<Editorial[]>;
    findByNombre(nombre: string): Promise<Editorial[]>;
    update(id: number, updateEditorialDto: UpdateEditorialDto): Promise<Editorial>;
    remove(id: number): Promise<void>;
}
