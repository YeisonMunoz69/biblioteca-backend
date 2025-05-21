import { HistorialPrestamo } from './entities/historial-prestamo.entity';
import { HistorialPrestamoRepository } from './repositories/historial-prestamo.repository';
import { HistorialPrestamoFilterDto } from './dto/historial-prestamo-filter.dto';
export declare class HistorialPrestamoService {
    private historialRepository;
    constructor(historialRepository: HistorialPrestamoRepository);
    findAll(): Promise<HistorialPrestamo[]>;
    findOne(id: number): Promise<HistorialPrestamo>;
    findByPrestamo(prestamoId: number): Promise<HistorialPrestamo[]>;
    findByUsuario(usuarioId: number): Promise<HistorialPrestamo[]>;
    findByEjemplar(ejemplarId: number): Promise<HistorialPrestamo[]>;
    findWithFilters(filterDto: HistorialPrestamoFilterDto): Promise<HistorialPrestamo[]>;
}
