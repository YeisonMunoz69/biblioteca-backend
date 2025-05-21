import { Libro } from '../../libros/entities/libro.entity';
export declare class Categoria {
    id: number;
    nombre: string;
    descripcion: string;
    categoriaPadreId: number;
    categoriaPadre: Categoria;
    subcategorias: Categoria[];
    libros: Libro[];
}
