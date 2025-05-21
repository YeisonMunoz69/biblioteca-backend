import { Prestamo } from '../../prestamos/entities/prestamo.entity';
export declare class HistorialPrestamo {
    id: number;
    prestamoId: number;
    usuarioId: number;
    ejemplarId: number;
    estadoAnterior: string;
    estadoNuevo: string;
    fechaCambio: Date;
    usuarioDb: string;
    prestamo: Prestamo;
}
