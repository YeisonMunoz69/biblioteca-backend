import { EjemplarService } from './ejemplar.service';
import { CreateEjemplarDto } from './dto/create-ejemplar.dto';
import { UpdateEjemplarDto } from './dto/update-ejemplar.dto';
import { Ejemplar } from './entities/ejemplar.entity';
import { EjemplarReadModel } from './read-models/ejemplar.read-model';
export declare class EjemplarController {
    private readonly ejemplarService;
    private readonly ejemplarReadModel;
    constructor(ejemplarService: EjemplarService, ejemplarReadModel: EjemplarReadModel);
    create(createEjemplarDto: CreateEjemplarDto): Promise<Ejemplar>;
    findAll(libroId?: number, estado?: string): Promise<Ejemplar[]>;
    findOne(id: number): Promise<Ejemplar>;
    findByLibro(id: number): Promise<Ejemplar[]>;
    search(query: string): Promise<any[]>;
    findMasPrestados(limit?: number): Promise<any[]>;
    countByLibro(libroId: number): Promise<any>;
    update(id: number, updateEjemplarDto: UpdateEjemplarDto): Promise<Ejemplar>;
    cambiarEstado(id: number, estado: string): Promise<Ejemplar>;
    remove(id: number): Promise<void>;
}
