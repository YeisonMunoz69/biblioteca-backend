import { Document } from 'mongoose';
export declare class HistorialPrestamoDocument extends Document {
    id: number;
    prestamoId: number;
    usuarioId: number;
    ejemplarId: number;
    estadoAnterior: string;
    estadoNuevo: string;
    fechaCambio: Date;
    usuarioDb: string;
    prestamo: {
        id: number;
        fechaPrestamo: Date;
        fechaDevolucionPrevista: Date;
        fechaDevolucionReal: Date;
        estado: string;
    };
    usuario: {
        id: number;
        nombre: string;
        apellido: string;
        email: string;
        tipoUsuario: string;
    };
    ejemplar: {
        id: number;
        estado: string;
        libro: {
            id: number;
            titulo: string;
            isbn: string;
        };
    };
    tipoTransaccion: string;
    metadatos: {
        diasPrestamo: number;
        enTiempo: boolean;
        diasRetraso: number;
    };
}
export declare const HistorialPrestamoSchema: import("mongoose").Schema<HistorialPrestamoDocument, import("mongoose").Model<HistorialPrestamoDocument, any, any, any, Document<unknown, any, HistorialPrestamoDocument, any> & HistorialPrestamoDocument & Required<{
    _id: unknown;
}> & {
    __v: number;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, HistorialPrestamoDocument, Document<unknown, {}, import("mongoose").FlatRecord<HistorialPrestamoDocument>, {}> & import("mongoose").FlatRecord<HistorialPrestamoDocument> & Required<{
    _id: unknown;
}> & {
    __v: number;
}>;
