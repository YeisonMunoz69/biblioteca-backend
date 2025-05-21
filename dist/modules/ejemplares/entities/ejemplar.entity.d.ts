import { Libro } from '../../libros/entities/libro.entity';
import { Ubicacion } from '../../ubicaciones/entities/ubicacion.entity';
export declare class Ejemplar {
    id: number;
    libroId: number;
    estado: string;
    ubicacionId: number;
    fechaAdquisicion: Date;
    libro: Libro;
    ubicacion: Ubicacion;
}
