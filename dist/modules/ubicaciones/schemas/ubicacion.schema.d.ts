import { Document } from 'mongoose';
export declare class UbicacionDocument extends Document {
    id: number;
    edificio: string;
    piso: string;
    seccion: string;
    estanteria: string;
    descripcion: string;
    ejemplares: Array<{
        id: number;
        estado: string;
        libro: {
            id: number;
            titulo: string;
            isbn: string;
        };
    }>;
    ubicacionCompleta: string;
    estadisticas: {
        totalEjemplares: number;
        ejemplaresDisponibles: number;
        ejemplaresPrestados: number;
        ejemplaresEnReparacion: number;
        categoriasMasComunes: Array<{
            id: number;
            nombre: string;
            cantidad: number;
        }>;
    };
}
export declare const UbicacionSchema: import("mongoose").Schema<UbicacionDocument, import("mongoose").Model<UbicacionDocument, any, any, any, Document<unknown, any, UbicacionDocument, any> & UbicacionDocument & Required<{
    _id: unknown;
}> & {
    __v: number;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, UbicacionDocument, Document<unknown, {}, import("mongoose").FlatRecord<UbicacionDocument>, {}> & import("mongoose").FlatRecord<UbicacionDocument> & Required<{
    _id: unknown;
}> & {
    __v: number;
}>;
