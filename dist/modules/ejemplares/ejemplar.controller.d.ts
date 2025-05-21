import { EjemplarService } from './ejemplar.service';
import { CreateEjemplarDto } from './dto/create-ejemplar.dto';
import { UpdateEjemplarDto } from './dto/update-ejemplar.dto';
import { Ejemplar } from './entities/ejemplar.entity';
export declare class EjemplarController {
    private readonly ejemplarService;
    constructor(ejemplarService: EjemplarService);
    create(createEjemplarDto: CreateEjemplarDto): Promise<Ejemplar>;
    findAll(libroId?: number, estado?: string): Promise<Ejemplar[]>;
    findOne(id: number): Promise<Ejemplar>;
    findByLibro(id: number): Promise<Ejemplar[]>;
    update(id: number, updateEjemplarDto: UpdateEjemplarDto): Promise<Ejemplar>;
    cambiarEstado(id: number, estado: string): Promise<Ejemplar>;
    remove(id: number): Promise<void>;
}
