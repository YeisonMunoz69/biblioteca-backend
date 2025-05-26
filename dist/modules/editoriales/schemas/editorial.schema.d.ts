import { Document } from 'mongoose';
export declare class EditorialDocument extends Document {
    id: number;
    nombre: string;
    pais: string;
    sitioWeb: string;
    libros: Array<{
        id: number;
        titulo: string;
        isbn: string;
        anioPublicacion: number;
    }>;
    estadisticas: {
        totalLibros: number;
        paisesOperacion: string[];
        aniosMasPublicados: Array<{
            anio: number;
            cantidad: number;
        }>;
    };
}
export declare const EditorialSchema: import("mongoose").Schema<EditorialDocument, import("mongoose").Model<EditorialDocument, any, any, any, Document<unknown, any, EditorialDocument, any> & EditorialDocument & Required<{
    _id: unknown;
}> & {
    __v: number;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, EditorialDocument, Document<unknown, {}, import("mongoose").FlatRecord<EditorialDocument>, {}> & import("mongoose").FlatRecord<EditorialDocument> & Required<{
    _id: unknown;
}> & {
    __v: number;
}>;
