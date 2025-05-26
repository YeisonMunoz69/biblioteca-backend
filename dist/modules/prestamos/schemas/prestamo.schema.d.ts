import { Document } from 'mongoose';
export declare class PrestamoDocument extends Document {
    id: number;
    usuarioId: number;
    ejemplarId: number;
    fechaPrestamo: Date;
    fechaDevolucionPrevista: Date;
    fechaDevolucionReal: Date;
    estado: string;
    diasRetraso: number;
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
            autores: Array<{
                id: number;
                nombre: string;
                apellido: string;
            }>;
        };
        ubicacion?: {
            id: number;
            edificio: string;
            piso: string;
            seccion: string;
            estanteria: string;
        };
    };
    notificacionEnviada: boolean;
    ultimaNotificacion: Date;
    historiales: Array<{
        id: number;
        estadoAnterior: string;
        estadoNuevo: string;
        fechaCambio: Date;
    }>;
}
export declare const PrestamoSchema: import("mongoose").Schema<PrestamoDocument, import("mongoose").Model<PrestamoDocument, any, any, any, Document<unknown, any, PrestamoDocument, any> & PrestamoDocument & Required<{
    _id: unknown;
}> & {
    __v: number;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, PrestamoDocument, Document<unknown, {}, import("mongoose").FlatRecord<PrestamoDocument>, {}> & import("mongoose").FlatRecord<PrestamoDocument> & Required<{
    _id: unknown;
}> & {
    __v: number;
}>;
