import { OnModuleInit } from '@nestjs/common';
import { Model } from 'mongoose';
import { EventBusService } from '../../../common/events/event-bus.service';
import { HistorialPrestamoRepository } from '../repositories/historial-prestamo.repository';
import { HistorialPrestamoDocument } from '../schemas/historial-prestamo.schema';
import { PrestamoRepository } from '../../prestamos/repositories/prestamo.repository';
import { UsuarioRepository } from '../../usuarios/repositories/usuario.repository';
import { EjemplarRepository } from '../../ejemplares/repositories/ejemplar.repository';
export declare class HistorialPrestamoSyncService implements OnModuleInit {
    private readonly eventBus;
    private readonly historialRepository;
    private readonly prestamoRepository;
    private readonly usuarioRepository;
    private readonly ejemplarRepository;
    private historialModel;
    constructor(eventBus: EventBusService, historialRepository: HistorialPrestamoRepository, prestamoRepository: PrestamoRepository, usuarioRepository: UsuarioRepository, ejemplarRepository: EjemplarRepository, historialModel: Model<HistorialPrestamoDocument>);
    onModuleInit(): void;
    syncAll(): Promise<void>;
    syncHistorial(historial: any): Promise<boolean>;
    handleHistorialCreated(data: any): Promise<void>;
}
