import { Ejemplar } from './entities/ejemplar.entity';
import { EjemplarRepository } from './repositories/ejemplar.repository';
import { CreateEjemplarDto } from './dto/create-ejemplar.dto';
import { UpdateEjemplarDto } from './dto/update-ejemplar.dto';
export declare class EjemplarService {
    private ejemplarRepository;
    constructor(ejemplarRepository: EjemplarRepository);
    create(createEjemplarDto: CreateEjemplarDto): Promise<Ejemplar>;
    findAll(): Promise<Ejemplar[]>;
    findOne(id: number): Promise<Ejemplar>;
    findByLibro(libroId: number): Promise<Ejemplar[]>;
    findByEstado(estado: string): Promise<Ejemplar[]>;
    findDisponiblesByLibro(libroId: number): Promise<Ejemplar[]>;
    update(id: number, updateEjemplarDto: UpdateEjemplarDto): Promise<Ejemplar>;
    cambiarEstado(id: number, nuevoEstado: string): Promise<Ejemplar>;
    remove(id: number): Promise<void>;
}
