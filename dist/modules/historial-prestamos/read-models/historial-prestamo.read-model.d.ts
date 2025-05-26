import { Model } from 'mongoose';
import { HistorialPrestamoDocument } from '../schemas/historial-prestamo.schema';
import { HistorialPrestamoFilterDto } from '../dto/historial-prestamo-filter.dto';
export declare class HistorialPrestamoReadModel {
    private historialModel;
    constructor(historialModel: Model<HistorialPrestamoDocument>);
    findAll(): Promise<HistorialPrestamoDocument[]>;
    findOne(id: number): Promise<HistorialPrestamoDocument>;
    findByPrestamo(prestamoId: number): Promise<HistorialPrestamoDocument[]>;
    findByUsuario(usuarioId: number): Promise<HistorialPrestamoDocument[]>;
    findByEjemplar(ejemplarId: number): Promise<HistorialPrestamoDocument[]>;
    findByLibro(libroId: number): Promise<HistorialPrestamoDocument[]>;
    findWithFilters(filterDto: HistorialPrestamoFilterDto): Promise<HistorialPrestamoDocument[]>;
    findByTipoTransaccion(tipo: string): Promise<HistorialPrestamoDocument[]>;
    getEstadisticasCambiosEstado(): Promise<any>;
    getEstadisticasPorMes(anio: number): Promise<any>;
}
