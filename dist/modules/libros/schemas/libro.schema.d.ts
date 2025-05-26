import { Document } from 'mongoose';
export declare class LibroDocument extends Document {
    id: number;
    titulo: string;
    isbn: string;
    anioPublicacion: number;
    editorialId: number;
    idioma: string;
    descripcion: string;
    editorial: {
        id: number;
        nombre: string;
        pais: string;
    };
    autores: Array<{
        id: number;
        nombre: string;
        apellido: string;
        nacionalidad: string;
    }>;
    categorias: Array<{
        id: number;
        nombre: string;
        descripcion: string;
    }>;
    ejemplares: Array<{
        id: number;
        estado: string;
        ubicacion?: {
            id: number;
            edificio: string;
            piso: string;
            seccion: string;
            estanteria: string;
        };
    }>;
    estadisticas: {
        totalEjemplares: number;
        disponibles: number;
        prestados: number;
        enReparacion: number;
        vecesPrestado: number;
        ultimoPrestamo: Date;
    };
}
export declare const LibroSchema: import("mongoose").Schema<LibroDocument, import("mongoose").Model<LibroDocument, any, any, any, Document<unknown, any, LibroDocument, any> & LibroDocument & Required<{
    _id: unknown;
}> & {
    __v: number;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, LibroDocument, Document<unknown, {}, import("mongoose").FlatRecord<LibroDocument>, {}> & import("mongoose").FlatRecord<LibroDocument> & Required<{
    _id: unknown;
}> & {
    __v: number;
}>;
