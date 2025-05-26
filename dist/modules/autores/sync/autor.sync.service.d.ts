import { OnModuleInit } from '@nestjs/common';
import { Model } from 'mongoose';
import { EventBusService } from '../../../common/events/event-bus.service';
import { AutorRepository } from '../repositories/autor.repository';
import { AutorDocument } from '../schemas/autor.schema';
export declare class AutorSyncService implements OnModuleInit {
    private readonly eventBus;
    private readonly autorRepository;
    private autorModel;
    constructor(eventBus: EventBusService, autorRepository: AutorRepository, autorModel: Model<AutorDocument>);
    onModuleInit(): void;
    syncAll(): Promise<void>;
    syncAutor(autor: any): Promise<boolean>;
    handleAutorCreated(data: any): Promise<void>;
    handleAutorUpdated(data: any): Promise<void>;
    handleAutorDeleted(data: any): Promise<void>;
    handleLibroCreated(data: any): Promise<void>;
    handleLibroUpdated(data: any): Promise<void>;
}
