import { Prestamo } from '../../prestamos/entities/prestamo.entity';
import { Usuario } from '../../usuarios/entities/usuario.entity';
import { Ejemplar } from '../../ejemplares/entities/ejemplar.entity';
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
    usuario: Usuario;
    ejemplar: Ejemplar;
}
