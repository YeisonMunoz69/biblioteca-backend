import { Model } from 'mongoose';
import { UbicacionDocument } from '../schemas/ubicacion.schema';
export declare class UbicacionReadModel {
    private ubicacionModel;
    constructor(ubicacionModel: Model<UbicacionDocument>);
    findAll(): Promise<UbicacionDocument[]>;
    findOne(id: number): Promise<UbicacionDocument>;
    findByEdificio(edificio: string): Promise<UbicacionDocument[]>;
    findByPiso(piso: string): Promise<UbicacionDocument[]>;
    findBySeccion(seccion: string): Promise<UbicacionDocument[]>;
    findByEstanteria(estanteria: string): Promise<UbicacionDocument[]>;
    search(query: string): Promise<UbicacionDocument[]>;
    getUbicacionesConMasEjemplares(limit?: number): Promise<UbicacionDocument[]>;
    getUbicacionesConMasDisponibilidad(): Promise<UbicacionDocument[]>;
    getEstadisticasPorEdificio(): Promise<any[]>;
}
