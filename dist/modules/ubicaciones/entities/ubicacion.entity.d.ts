import { Ejemplar } from '../../ejemplares/entities/ejemplar.entity';
export declare class Ubicacion {
    id: number;
    edificio: string;
    piso: string;
    seccion: string;
    estanteria: string;
    descripcion: string;
    ejemplares: Ejemplar[];
}
