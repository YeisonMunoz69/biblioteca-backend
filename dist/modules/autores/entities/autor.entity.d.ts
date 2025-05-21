import { Libro } from '../../libros/entities/libro.entity';
export declare class Autor {
    id: number;
    nombre: string;
    apellido: string;
    nacionalidad: string;
    fechaNacimiento: Date;
    libros: Libro[];
}
