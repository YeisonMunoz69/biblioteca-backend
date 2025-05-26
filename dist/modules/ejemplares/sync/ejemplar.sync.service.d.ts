import { OnModuleInit } from '@nestjs/common';
import { Model } from 'mongoose';
import { EventBusService } from '../../../common/events/event-bus.service';
import { EjemplarRepository } from '../repositories/ejemplar.repository';
import { EjemplarDocument } from '../schemas/ejemplar.schema';
import { PrestamoRepository } from '../../prestamos/repositories/prestamo.repository';
export declare class EjemplarSyncService implements OnModuleInit {
    private readonly eventBus;
    private readonly ejemplarRepository;
    private readonly prestamoRepository;
    private ejemplarModel;
    constructor(eventBus: EventBusService, ejemplarRepository: EjemplarRepository, prestamoRepository: PrestamoRepository, ejemplarModel: Model<EjemplarDocument>);
    onModuleInit(): void;
    syncAll(): Promise<void>;
    syncEjemplar(ejemplar: any): Promise<boolean>;
    handleEjemplarCreated(data: any): Promise<void>;
    handleEjemplarUpdated(data: any): Promise<void>;
    handleEjemplarDeleted(data: any): Promise<void>;
    handlePrestamoCreated(data: any): Promise<void>;
    handlePrestamoDevuelto(data: any): Promise<void>;
}
