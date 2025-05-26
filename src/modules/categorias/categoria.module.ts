import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MongooseModule } from '@nestjs/mongoose';
import { Categoria } from './entities/categoria.entity';
import { CategoriaController } from './categoria.controller';
import { CategoriaService } from './categoria.service';
import { CategoriaRepository } from './repositories/categoria.repository';
import { CategoriaDocument, CategoriaSchema } from './schemas/categoria.schema';
import { CategoriaReadModel } from './read-models/categoria.read-model';
import { CategoriaSyncService } from './sync/categoria.sync.service';
import { EventBusModule } from '../../common/events/event-bus.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([Categoria]),
    MongooseModule.forFeature([
      { name: CategoriaDocument.name, schema: CategoriaSchema },
    ]),
    EventBusModule,
  ],
  controllers: [CategoriaController],
  providers: [
    CategoriaService,
    CategoriaRepository,
    CategoriaReadModel,
    CategoriaSyncService,
  ],
  exports: [
    CategoriaService,
    CategoriaRepository,
    CategoriaReadModel,
    CategoriaSyncService,
  ],
})
export class CategoriaModule {}
