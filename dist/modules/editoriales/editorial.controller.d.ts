import { EditorialService } from './editorial.service';
import { CreateEditorialDto } from './dto/create-editorial.dto';
import { UpdateEditorialDto } from './dto/update-editorial.dto';
import { Editorial } from './entities/editorial.entity';
export declare class EditorialController {
    private readonly editorialService;
    constructor(editorialService: EditorialService);
    create(createEditorialDto: CreateEditorialDto): Promise<Editorial>;
    findAll(nombre?: string): Promise<Editorial[]>;
    findWithLibros(): Promise<Editorial[]>;
    findOne(id: number): Promise<Editorial>;
    update(id: number, updateEditorialDto: UpdateEditorialDto): Promise<Editorial>;
    remove(id: number): Promise<void>;
}
