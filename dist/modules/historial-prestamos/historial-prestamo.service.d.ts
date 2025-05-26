import { HistorialPrestamoRepository } from './repositories/historial-prestamo.repository';
import { HistorialPrestamoFilterDto } from './dto/historial-prestamo-filter.dto';
import { EventBusService } from '../../common/events/event-bus.service';
import { HistorialPrestamoReadModel } from './read-models/historial-prestamo.read-model';
export declare class HistorialPrestamoService {
    private historialRepository;
    private historialReadModel;
    private eventBus;
    constructor(historialRepository: HistorialPrestamoRepository, historialReadModel: HistorialPrestamoReadModel, eventBus: EventBusService);
    findAll(): Promise<any[]>;
    findOne(id: number): Promise<any>;
    findByPrestamo(prestamoId: number): Promise<any[]>;
    findByUsuario(usuarioId: number): Promise<any[]>;
    findByEjemplar(ejemplarId: number): Promise<any[]>;
    findWithFilters(filterDto: HistorialPrestamoFilterDto): Promise<any[]>;
    findByLibro(libroId: number): Promise<any[]>;
    findByTipoTransaccion(tipo: string): Promise<any[]>;
    getEstadisticasCambiosEstado(): Promise<any>;
    getEstadisticasPorMes(anio: number): Promise<any>;
}
