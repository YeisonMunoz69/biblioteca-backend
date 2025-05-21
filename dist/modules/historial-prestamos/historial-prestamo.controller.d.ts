import { HistorialPrestamoService } from './historial-prestamo.service';
import { HistorialPrestamo } from './entities/historial-prestamo.entity';
import { HistorialPrestamoFilterDto } from './dto/historial-prestamo-filter.dto';
export declare class HistorialPrestamoController {
    private readonly historialService;
    constructor(historialService: HistorialPrestamoService);
    findAll(filterDto: HistorialPrestamoFilterDto): Promise<HistorialPrestamo[]>;
    findOne(id: number): Promise<HistorialPrestamo>;
    findByPrestamo(prestamoId: number): Promise<HistorialPrestamo[]>;
    findByUsuario(usuarioId: number): Promise<HistorialPrestamo[]>;
    findByEjemplar(ejemplarId: number): Promise<HistorialPrestamo[]>;
}
