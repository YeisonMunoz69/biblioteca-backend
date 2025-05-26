import { OnModuleInit } from '@nestjs/common';
import { Model } from 'mongoose';
import { EventBusService } from '../../../common/events/event-bus.service';
import { UsuarioRepository } from '../repositories/usuario.repository';
import { UsuarioDocument } from '../schemas/usuario.schema';
import { PrestamoRepository } from '../../prestamos/repositories/prestamo.repository';
export declare class UsuarioSyncService implements OnModuleInit {
    private readonly eventBus;
    private readonly usuarioRepository;
    private readonly prestamoRepository;
    private usuarioModel;
    constructor(eventBus: EventBusService, usuarioRepository: UsuarioRepository, prestamoRepository: PrestamoRepository, usuarioModel: Model<UsuarioDocument>);
    onModuleInit(): void;
    syncAll(): Promise<void>;
    syncUsuario(usuario: any): Promise<boolean>;
    handleUsuarioCreated(data: any): Promise<void>;
    handleUsuarioUpdated(data: any): Promise<void>;
    handleUsuarioDeleted(data: any): Promise<void>;
    handlePrestamoCreated(data: any): Promise<void>;
    handlePrestamoUpdated(data: any): Promise<void>;
    handlePrestamoDevuelto(data: any): Promise<void>;
}
