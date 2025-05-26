import { Model } from 'mongoose';
import { PrestamoDocument } from '../schemas/prestamo.schema';
export declare class PrestamoReadModel {
    private prestamoModel;
    constructor(prestamoModel: Model<PrestamoDocument>);
    findAll(): Promise<PrestamoDocument[]>;
    findOne(id: number): Promise<PrestamoDocument>;
    findByUsuario(usuarioId: number): Promise<PrestamoDocument[]>;
    findByEjemplar(ejemplarId: number): Promise<PrestamoDocument[]>;
    findByEstado(estado: string): Promise<PrestamoDocument[]>;
    findPrestamosActivos(): Promise<PrestamoDocument[]>;
    findPrestamosAtrasados(): Promise<PrestamoDocument[]>;
    findPrestamosActivosByUsuario(usuarioId: number): Promise<PrestamoDocument[]>;
    findPrestamosAtrasadosByUsuario(usuarioId: number): Promise<PrestamoDocument[]>;
    findPrestamosPorVencer(diasMargen: number): Promise<PrestamoDocument[]>;
    findPrestamosPorLibro(libroId: number): Promise<PrestamoDocument[]>;
    calcularEstadisticasPrestamos(): Promise<any>;
}
