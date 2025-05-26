import { Document } from 'mongoose';
export declare class UsuarioDocument extends Document {
    id: number;
    nombre: string;
    apellido: string;
    email: string;
    telefono: string;
    tipoUsuario: string;
    fechaRegistro: Date;
    nombreCompleto: string;
    prestamosActivos: any[];
    historialPrestamos: any[];
    estadisticas: {
        totalPrestamos: number;
        prestamosActivos: number;
        prestamosVencidos: number;
        ultimaActividad: Date;
    };
}
export declare const UsuarioSchema: import("mongoose").Schema<UsuarioDocument, import("mongoose").Model<UsuarioDocument, any, any, any, Document<unknown, any, UsuarioDocument, any> & UsuarioDocument & Required<{
    _id: unknown;
}> & {
    __v: number;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, UsuarioDocument, Document<unknown, {}, import("mongoose").FlatRecord<UsuarioDocument>, {}> & import("mongoose").FlatRecord<UsuarioDocument> & Required<{
    _id: unknown;
}> & {
    __v: number;
}>;
