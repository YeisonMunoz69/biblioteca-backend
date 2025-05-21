import { Usuario } from '../../usuarios/entities/usuario.entity';
import { Ejemplar } from '../../ejemplares/entities/ejemplar.entity';
import { HistorialPrestamo } from '../../historial-prestamos/entities/historial-prestamo.entity';
export declare class Prestamo {
    id: number;
    usuarioId: number;
    ejemplarId: number;
    fechaPrestamo: Date;
    fechaDevolucionPrevista: Date;
    fechaDevolucionReal: Date;
    estado: string;
    historiales: HistorialPrestamo[];
    usuario: Usuario;
    ejemplar: Ejemplar;
}
