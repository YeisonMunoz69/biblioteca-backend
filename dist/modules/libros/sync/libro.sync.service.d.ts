import { OnModuleInit } from '@nestjs/common';
import { Model } from 'mongoose';
import { EventBusService } from '../../../common/events/event-bus.service';
import { LibroRepository } from '../repositories/libro.repository';
import { LibroDocument } from '../schemas/libro.schema';
import { EjemplarRepository } from '../../ejemplares/repositories/ejemplar.repository';
import { PrestamoRepository } from '../../prestamos/repositories/prestamo.repository';
export declare class LibroSyncService implements OnModuleInit {
    private readonly eventBus;
    private readonly libroRepository;
    private readonly ejemplarRepository;
    private readonly prestamoRepository;
    private libroModel;
    constructor(eventBus: EventBusService, libroRepository: LibroRepository, ejemplarRepository: EjemplarRepository, prestamoRepository: PrestamoRepository, libroModel: Model<LibroDocument>);
    onModuleInit(): void;
    syncAll(): Promise<void>;
    syncLibro(libro: any): Promise<boolean>;
    handleLibroCreated(data: any): Promise<void>;
    handleLibroUpdated(data: any): Promise<void>;
    handleLibroDeleted(data: any): Promise<void>;
    handleEjemplarCreated(data: any): Promise<void>;
    handleEjemplarUpdated(data: any): Promise<void>;
    handleEjemplarDeleted(data: any): Promise<void>;
    handlePrestamoCreated(data: any): Promise<void>;
    handlePrestamoDevuelto(data: any): Promise<void>;
}
