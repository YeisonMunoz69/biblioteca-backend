import { OnModuleInit } from '@nestjs/common';
import { Model } from 'mongoose';
import { EventBusService } from '../../../common/events/event-bus.service';
import { EditorialRepository } from '../repositories/editorial.repository';
import { EditorialDocument } from '../schemas/editorial.schema';
export declare class EditorialSyncService implements OnModuleInit {
    private readonly eventBus;
    private readonly editorialRepository;
    private editorialModel;
    constructor(eventBus: EventBusService, editorialRepository: EditorialRepository, editorialModel: Model<EditorialDocument>);
    onModuleInit(): void;
    syncAll(): Promise<void>;
    syncEditorial(editorial: any): Promise<boolean>;
    handleEditorialCreated(data: any): Promise<void>;
    handleEditorialUpdated(data: any): Promise<void>;
    handleEditorialDeleted(data: any): Promise<void>;
    handleLibroCreated(data: any): Promise<void>;
    handleLibroUpdated(data: any): Promise<void>;
}
