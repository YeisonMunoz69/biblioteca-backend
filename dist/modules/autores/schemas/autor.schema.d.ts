import { Document } from 'mongoose';
export declare class AutorDocument extends Document {
    id: number;
    nombre: string;
    apellido: string;
    nacionalidad: string;
    fechaNacimiento: Date;
    nombreCompleto: string;
    libros: Array<{
        id: number;
        titulo: string;
        isbn: string;
        anioPublicacion: number;
    }>;
    estadisticas: {
        totalLibros: number;
        librosMasRecientes: Array<{
            id: number;
            titulo: string;
            anioPublicacion: number;
        }>;
    };
}
export declare const AutorSchema: import("mongoose").Schema<AutorDocument, import("mongoose").Model<AutorDocument, any, any, any, Document<unknown, any, AutorDocument, any> & AutorDocument & Required<{
    _id: unknown;
}> & {
    __v: number;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, AutorDocument, Document<unknown, {}, import("mongoose").FlatRecord<AutorDocument>, {}> & import("mongoose").FlatRecord<AutorDocument> & Required<{
    _id: unknown;
}> & {
    __v: number;
}>;
