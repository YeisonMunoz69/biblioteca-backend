import { EditorialService } from './editorial.service';
import { CreateEditorialDto } from './dto/create-editorial.dto';
import { UpdateEditorialDto } from './dto/update-editorial.dto';
import { Editorial } from './entities/editorial.entity';
import { EditorialReadModel } from './read-models/editorial.read-model';
export declare class EditorialController {
    private readonly editorialService;
    private readonly editorialReadModel;
    constructor(editorialService: EditorialService, editorialReadModel: EditorialReadModel);
    create(createEditorialDto: CreateEditorialDto): Promise<Editorial>;
    findAll(nombre?: string): Promise<Editorial[]>;
    findWithLibros(): Promise<Editorial[]>;
    findOne(id: number): Promise<Editorial>;
    search(query: string): Promise<any[]>;
    getEditorialesPopulares(limit?: number): Promise<any[]>;
    update(id: number, updateEditorialDto: UpdateEditorialDto): Promise<Editorial>;
    remove(id: number): Promise<void>;
}
