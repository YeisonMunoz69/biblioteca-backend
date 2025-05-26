import { PrestamoService } from './prestamo.service';
import { CreatePrestamoDto } from './dto/create-prestamo.dto';
import { UpdatePrestamoDto } from './dto/update-prestamo.dto';
import { DevolverPrestamoDto } from './dto/devolver-prestamo.dto';
import { Prestamo } from './entities/prestamo.entity';
export declare class PrestamoController {
    private readonly prestamoService;
    constructor(prestamoService: PrestamoService);
    create(createPrestamoDto: CreatePrestamoDto): Promise<Prestamo>;
    findAll(usuarioId?: number, ejemplarId?: number, estado?: string): Promise<any[]>;
    findPrestamosPorVencer(diasMargen?: number): Promise<any[]>;
    findPrestamosPorLibro(libroId: number): Promise<any[]>;
    calcularEstadisticasPrestamos(): Promise<any>;
    findOne(id: number): Promise<any>;
    findByUsuario(id: number, estado?: string): Promise<any[]>;
    findByEjemplar(id: number): Promise<any[]>;
    update(id: number, updatePrestamoDto: UpdatePrestamoDto): Promise<Prestamo>;
    devolverPrestamo(id: number, devolverPrestamoDto: DevolverPrestamoDto): Promise<Prestamo>;
    remove(id: number): Promise<void>;
}
