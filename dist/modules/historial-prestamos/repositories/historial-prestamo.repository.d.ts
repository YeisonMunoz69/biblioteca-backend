import { DataSource, Repository } from 'typeorm';
import { HistorialPrestamo } from '../entities/historial-prestamo.entity';
export declare class HistorialPrestamoRepository extends Repository<HistorialPrestamo> {
    private dataSource;
    constructor(dataSource: DataSource);
    findByPrestamo(prestamoId: number): Promise<HistorialPrestamo[]>;
    findByUsuario(usuarioId: number): Promise<HistorialPrestamo[]>;
    findByEjemplar(ejemplarId: number): Promise<HistorialPrestamo[]>;
    findWithRelaciones(id: number): Promise<HistorialPrestamo>;
}
