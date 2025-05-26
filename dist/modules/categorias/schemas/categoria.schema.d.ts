import { Document } from 'mongoose';
export declare class CategoriaDocument extends Document {
    id: number;
    nombre: string;
    descripcion: string;
    categoriaPadreId: number;
    categoriaPadre: {
        id: number;
        nombre: string;
    };
    subcategorias: Array<{
        id: number;
        nombre: string;
    }>;
    libros: Array<{
        id: number;
        titulo: string;
        isbn: string;
    }>;
    nivel: number;
    rutaCompleta: string;
    estadisticas: {
        totalLibros: number;
        totalSubcategorias: number;
    };
}
export declare const CategoriaSchema: import("mongoose").Schema<CategoriaDocument, import("mongoose").Model<CategoriaDocument, any, any, any, Document<unknown, any, CategoriaDocument, any> & CategoriaDocument & Required<{
    _id: unknown;
}> & {
    __v: number;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, CategoriaDocument, Document<unknown, {}, import("mongoose").FlatRecord<CategoriaDocument>, {}> & import("mongoose").FlatRecord<CategoriaDocument> & Required<{
    _id: unknown;
}> & {
    __v: number;
}>;
