// src/modules/usuarios/usuario.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MongooseModule } from '@nestjs/mongoose';
import { Usuario } from './entities/usuario.entity';
import { UsuarioController } from './usuario.controller';
import { UsuarioService } from './usuario.service';
import { UsuarioRepository } from './repositories/usuario.repository';
import { UsuarioDocument, UsuarioSchema } from './schemas/usuario.schema';
import { UsuarioReadModel } from './read-models/usuario.read-model';
import { UsuarioSyncService } from './sync/usuario.sync.service';
import { EventBusModule } from '../../common/events/event-bus.module';
import { PrestamoRepository } from '../prestamos/repositories/prestamo.repository';

@Module({
  imports: [
    TypeOrmModule.forFeature([Usuario]),
    MongooseModule.forFeature([
      { name: UsuarioDocument.name, schema: UsuarioSchema },
    ]),
    EventBusModule,
  ],
  controllers: [UsuarioController],
  providers: [
    UsuarioService,
    UsuarioRepository,
    UsuarioReadModel,
    UsuarioSyncService,
    PrestamoRepository,
  ],
  exports: [
    UsuarioService,
    UsuarioRepository,
    UsuarioReadModel,
    UsuarioSyncService,
  ],
})
export class UsuarioModule {}
