import { OnModuleInit } from '@nestjs/common';
import { Model } from 'mongoose';
import { EventBusService } from '../../../common/events/event-bus.service';
import { PrestamoRepository } from '../repositories/prestamo.repository';
import { PrestamoDocument } from '../schemas/prestamo.schema';
import { UsuarioRepository } from '../../usuarios/repositories/usuario.repository';
import { EjemplarRepository } from '../../ejemplares/repositories/ejemplar.repository';
import { HistorialPrestamoRepository } from '../../historial-prestamos/repositories/historial-prestamo.repository';
export declare class PrestamoSyncService implements OnModuleInit {
    private readonly eventBus;
    private readonly prestamoRepository;
    private readonly usuarioRepository;
    private readonly ejemplarRepository;
    private readonly historialRepository;
    private prestamoModel;
    constructor(eventBus: EventBusService, prestamoRepository: PrestamoRepository, usuarioRepository: UsuarioRepository, ejemplarRepository: EjemplarRepository, historialRepository: HistorialPrestamoRepository, prestamoModel: Model<PrestamoDocument>);
    onModuleInit(): void;
    syncAll(): Promise<void>;
    syncPrestamo(prestamo: any): Promise<boolean>;
    handlePrestamoCreated(data: any): Promise<void>;
    handlePrestamoUpdated(data: any): Promise<void>;
    handlePrestamoDevuelto(data: any): Promise<void>;
    handleHistorialCreated(data: any): Promise<void>;
}
