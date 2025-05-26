import { Document } from 'mongoose';
export declare class EjemplarDocument extends Document {
    id: number;
    libroId: number;
    estado: string;
    ubicacionId: number;
    fechaAdquisicion: Date;
    libro: {
        id: number;
        titulo: string;
        isbn: string;
        autores: Array<{
            id: number;
            nombre: string;
            apellido: string;
        }>;
    };
    ubicacion: {
        id: number;
        edificio: string;
        piso: string;
        seccion: string;
        estanteria: string;
    };
    prestamoActual: {
        id: number;
        usuarioId: number;
        fechaPrestamo: Date;
        fechaDevolucionPrevista: Date;
        usuario: {
            id: number;
            nombre: string;
            apellido: string;
            email: string;
        };
    };
    historialPrestamos: Array<{
        id: number;
        fechaPrestamo: Date;
        fechaDevolucion: Date;
        usuario: {
            id: number;
            nombre: string;
        };
    }>;
    estadisticas: {
        vecesPrestado: number;
        tiempoPromedioDevolucion: number;
        ultimoPrestamo: Date;
        tiempoDisponibilidad: number;
    };
}
export declare const EjemplarSchema: import("mongoose").Schema<EjemplarDocument, import("mongoose").Model<EjemplarDocument, any, any, any, Document<unknown, any, EjemplarDocument, any> & EjemplarDocument & Required<{
    _id: unknown;
}> & {
    __v: number;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, EjemplarDocument, Document<unknown, {}, import("mongoose").FlatRecord<EjemplarDocument>, {}> & import("mongoose").FlatRecord<EjemplarDocument> & Required<{
    _id: unknown;
}> & {
    __v: number;
}>;
