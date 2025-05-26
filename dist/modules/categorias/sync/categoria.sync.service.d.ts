import { OnModuleInit } from '@nestjs/common';
import { Model } from 'mongoose';
import { EventBusService } from '../../../common/events/event-bus.service';
import { CategoriaRepository } from '../repositories/categoria.repository';
import { CategoriaDocument } from '../schemas/categoria.schema';
export declare class CategoriaSyncService implements OnModuleInit {
    private readonly eventBus;
    private readonly categoriaRepository;
    private categoriaModel;
    constructor(eventBus: EventBusService, categoriaRepository: CategoriaRepository, categoriaModel: Model<CategoriaDocument>);
    onModuleInit(): void;
    syncAll(): Promise<void>;
    syncCategoria(categoria: any): Promise<boolean>;
    actualizarRutasCompletas(): Promise<void>;
    construirRutaCompleta(categoria: any, categoriasMap: Map<number, any>): string;
    handleCategoriaCreated(data: any): Promise<void>;
    handleCategoriaUpdated(data: any): Promise<void>;
    handleCategoriaDeleted(data: any): Promise<void>;
    handleLibroCreated(data: any): Promise<void>;
    handleLibroUpdated(data: any): Promise<void>;
}
