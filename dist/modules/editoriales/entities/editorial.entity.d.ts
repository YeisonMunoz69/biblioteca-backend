import { Libro } from '../../libros/entities/libro.entity';
export declare class Editorial {
    id: number;
    nombre: string;
    pais: string;
    sitioWeb: string;
    libros: Libro[];
}
