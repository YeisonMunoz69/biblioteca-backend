import { Prestamo } from './entities/prestamo.entity';
import { PrestamoRepository } from './repositories/prestamo.repository';
import { CreatePrestamoDto } from './dto/create-prestamo.dto';
import { UpdatePrestamoDto } from './dto/update-prestamo.dto';
import { DevolverPrestamoDto } from './dto/devolver-prestamo.dto';
import { EjemplarRepository } from './../ejemplares/repositories/ejemplar.repository';
export declare class PrestamoService {
    private prestamoRepository;
    private ejemplarRepository;
    constructor(prestamoRepository: PrestamoRepository, ejemplarRepository: EjemplarRepository);
    create(createPrestamoDto: CreatePrestamoDto): Promise<Prestamo>;
    findAll(): Promise<Prestamo[]>;
    findOne(id: number): Promise<Prestamo>;
    findByUsuario(usuarioId: number): Promise<Prestamo[]>;
    findByEjemplar(ejemplarId: number): Promise<Prestamo[]>;
    findPrestamosActivos(): Promise<Prestamo[]>;
    findPrestamosAtrasados(): Promise<Prestamo[]>;
    update(id: number, updatePrestamoDto: UpdatePrestamoDto): Promise<Prestamo>;
    devolverPrestamo(id: number, devolverPrestamoDto: DevolverPrestamoDto): Promise<Prestamo>;
    remove(id: number): Promise<void>;
    findPrestamosActivosByUsuario(usuarioId: number): Promise<Prestamo[]>;
    findPrestamosAtrasadosByUsuario(usuarioId: number): Promise<Prestamo[]>;
}
