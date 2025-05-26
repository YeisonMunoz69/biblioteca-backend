import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MongooseModule } from '@nestjs/mongoose';
import { Editorial } from './entities/editorial.entity';
import { EditorialController } from './editorial.controller';
import { EditorialService } from './editorial.service';
import { EditorialRepository } from './repositories/editorial.repository';
import { EditorialDocument, EditorialSchema } from './schemas/editorial.schema';
import { EditorialReadModel } from './read-models/editorial.read-model';
import { EditorialSyncService } from './sync/editorial.sync.service';
import { EventBusModule } from '../../common/events/event-bus.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([Editorial]),
    MongooseModule.forFeature([
      { name: EditorialDocument.name, schema: EditorialSchema },
    ]),
    EventBusModule,
  ],
  controllers: [EditorialController],
  providers: [
    EditorialService,
    EditorialRepository,
    EditorialReadModel,
    EditorialSyncService,
  ],
  exports: [
    EditorialService,
    EditorialRepository,
    EditorialReadModel,
    EditorialSyncService,
  ],
})
export class EditorialModule {}
