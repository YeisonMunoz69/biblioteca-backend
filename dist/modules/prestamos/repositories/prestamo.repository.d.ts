import { DataSource, Repository } from 'typeorm';
import { Prestamo } from '../entities/prestamo.entity';
export declare class PrestamoRepository extends Repository<Prestamo> {
    private dataSource;
    constructor(dataSource: DataSource);
    findByUsuario(usuarioId: number): Promise<Prestamo[]>;
    findByEjemplar(ejemplarId: number): Promise<Prestamo[]>;
    findByEstado(estado: string): Promise<Prestamo[]>;
    findPrestamosActivos(): Promise<Prestamo[]>;
    findPrestamosAtrasados(): Promise<Prestamo[]>;
    findWithRelaciones(id: number): Promise<Prestamo>;
    contarPrestamosActivosPorUsuario(usuarioId: number): Promise<number>;
    findPrestamosActivosByUsuario(usuarioId: number): Promise<Prestamo[]>;
    findPrestamosAtrasadosByUsuario(usuarioId: number): Promise<Prestamo[]>;
}
