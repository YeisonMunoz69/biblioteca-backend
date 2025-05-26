import { HistorialPrestamoService } from './historial-prestamo.service';
import { HistorialPrestamo } from './entities/historial-prestamo.entity';
import { HistorialPrestamoFilterDto } from './dto/historial-prestamo-filter.dto';
import { HistorialPrestamoReadModel } from './read-models/historial-prestamo.read-model';
export declare class HistorialPrestamoController {
    private readonly historialService;
    private readonly historialReadModel;
    constructor(historialService: HistorialPrestamoService, historialReadModel: HistorialPrestamoReadModel);
    findAll(filterDto: HistorialPrestamoFilterDto): Promise<HistorialPrestamo[]>;
    findOne(id: number): Promise<HistorialPrestamo>;
    findByPrestamo(prestamoId: number): Promise<HistorialPrestamo[]>;
    findByUsuario(usuarioId: number): Promise<HistorialPrestamo[]>;
    findByEjemplar(ejemplarId: number): Promise<HistorialPrestamo[]>;
    findByLibro(libroId: number): Promise<any[]>;
    findByTipoTransaccion(tipo: string): Promise<any[]>;
    getEstadisticasCambiosEstado(): Promise<any>;
    getEstadisticasPorMes(anio: number): Promise<any>;
}
