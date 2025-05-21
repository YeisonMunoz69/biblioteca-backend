import { PrestamoService } from './prestamo.service';
import { CreatePrestamoDto } from './dto/create-prestamo.dto';
import { UpdatePrestamoDto } from './dto/update-prestamo.dto';
import { DevolverPrestamoDto } from './dto/devolver-prestamo.dto';
import { Prestamo } from './entities/prestamo.entity';
export declare class PrestamoController {
    private readonly prestamoService;
    constructor(prestamoService: PrestamoService);
    create(createPrestamoDto: CreatePrestamoDto): Promise<Prestamo>;
    findAll(usuarioId?: number, ejemplarId?: number, estado?: string): Promise<Prestamo[]>;
    findOne(id: number): Promise<Prestamo>;
    findByUsuario(id: number, estado?: string): Promise<Prestamo[]>;
    findByEjemplar(id: number): Promise<Prestamo[]>;
    update(id: number, updatePrestamoDto: UpdatePrestamoDto): Promise<Prestamo>;
    devolverPrestamo(id: number, devolverPrestamoDto: DevolverPrestamoDto): Promise<Prestamo>;
    remove(id: number): Promise<void>;
}
