import { Editorial } from '../../editoriales/entities/editorial.entity';
import { Autor } from '../../autores/entities/autor.entity';
import { Categoria } from '../../categorias/entities/categoria.entity';
import { Ejemplar } from '../../ejemplares/entities/ejemplar.entity';
export declare class Libro {
    id: number;
    titulo: string;
    isbn: string;
    anioPublicacion: number;
    editorialId: number;
    idioma: string;
    descripcion: string;
    ejemplares: Ejemplar[];
    editorial: Editorial;
    autores: Autor[];
    categorias: Categoria[];
}
