import { Model } from 'mongoose';
import { EjemplarDocument } from '../schemas/ejemplar.schema';
export declare class EjemplarReadModel {
    private ejemplarModel;
    constructor(ejemplarModel: Model<EjemplarDocument>);
    findAll(): Promise<EjemplarDocument[]>;
    findOne(id: number): Promise<EjemplarDocument>;
    findByLibro(libroId: number): Promise<EjemplarDocument[]>;
    findByEstado(estado: string): Promise<EjemplarDocument[]>;
    findByUbicacion(ubicacionId: number): Promise<EjemplarDocument[]>;
    findDisponiblesByLibro(libroId: number): Promise<EjemplarDocument[]>;
    findWithRelaciones(id: number): Promise<EjemplarDocument>;
    countByLibro(libroId: number): Promise<any>;
    findMasPrestados(limit?: number): Promise<EjemplarDocument[]>;
    search(query: string): Promise<EjemplarDocument[]>;
}
