import { OnModuleInit } from '@nestjs/common';
import { Model } from 'mongoose';
import { EventBusService } from '../../../common/events/event-bus.service';
import { UbicacionRepository } from '../repositories/ubicacion.repository';
import { UbicacionDocument } from '../schemas/ubicacion.schema';
import { EjemplarRepository } from '../../ejemplares/repositories/ejemplar.repository';
export declare class UbicacionSyncService implements OnModuleInit {
    private readonly eventBus;
    private readonly ubicacionRepository;
    private readonly ejemplarRepository;
    private ubicacionModel;
    constructor(eventBus: EventBusService, ubicacionRepository: UbicacionRepository, ejemplarRepository: EjemplarRepository, ubicacionModel: Model<UbicacionDocument>);
    onModuleInit(): void;
    syncAll(): Promise<void>;
    syncUbicacion(ubicacion: any): Promise<boolean>;
    handleUbicacionCreated(data: any): Promise<void>;
    handleUbicacionUpdated(data: any): Promise<void>;
    handleUbicacionDeleted(data: any): Promise<void>;
    handleEjemplarCreated(data: any): Promise<void>;
    handleEjemplarUpdated(data: any): Promise<void>;
    handleEjemplarDeleted(data: any): Promise<void>;
}
