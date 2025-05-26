import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { Usuario } from './entities/usuario.entity';
import { UsuarioRepository } from './repositories/usuario.repository';
import { CreateUsuarioDto } from './dto/create-usuario.dto';
import { UpdateUsuarioDto } from './dto/update-usuario.dto';
import { EventBusService } from '../../common/events/event-bus.service';
import { UsuarioReadModel } from './read-models/usuario.read-model';

@Injectable()
export class UsuarioService {
  constructor(
    private usuarioRepository: UsuarioRepository,
    private usuarioReadModel: UsuarioReadModel,
    private eventBus: EventBusService,
  ) {}

  async create(createUsuarioDto: CreateUsuarioDto): Promise<Usuario> {
    // Verificar si ya existe un usuario con ese email
    const existeEmail = await this.usuarioRepository.findByEmail(
      createUsuarioDto.email,
    );
    if (existeEmail) {
      throw new ConflictException(
        `Ya existe un usuario con el email ${createUsuarioDto.email}`,
      );
    }

    const usuario = this.usuarioRepository.create({
      ...createUsuarioDto,
      fechaRegistro: new Date(),
    });

    // Guardar en Oracle (base de datos principal)
    const usuarioCreado = await this.usuarioRepository.save(usuario);

    // Publicar evento para sincronización con MongoDB
    await this.eventBus.publish({
      name: 'usuario.created',
      data: usuarioCreado,
      timestamp: new Date(),
      aggregateId: usuarioCreado.id,
    });

    return usuarioCreado;
  }

  async findAll(): Promise<Usuario[] | any[]> {
    try {
      // Intentar leer desde MongoDB (más rápido)
      const usuariosMongoDb = await this.usuarioReadModel.findAll();
      if (usuariosMongoDb && usuariosMongoDb.length > 0) {
        return usuariosMongoDb;
      }
    } catch (error) {
      console.error('Error al leer de MongoDB, fallback a Oracle:', error);
    }

    // Fallback a Oracle si MongoDB falla o no tiene datos
    return this.usuarioRepository.find();
  }

  async findOne(id: number): Promise<any> {
    try {
      // Intentar leer desde MongoDB (más rápido)
      const usuarioMongoDb = await this.usuarioReadModel.findOne(id);
      if (usuarioMongoDb) {
        return usuarioMongoDb;
      }
    } catch (error) {
      console.error('Error al leer de MongoDB, fallback a Oracle:', error);
    }

    // Fallback a Oracle si MongoDB falla o no tiene datos
    const usuario = await this.usuarioRepository.findOne({ where: { id } });
    if (!usuario) {
      throw new NotFoundException(`No se encontró un usuario con el ID ${id}`);
    }
    return usuario;
  }

  async findByEmail(email: string): Promise<any> {
    try {
      // Intentar leer desde MongoDB (más rápido)
      const usuarioMongoDb = await this.usuarioReadModel.findByEmail(email);
      if (usuarioMongoDb) {
        return usuarioMongoDb;
      }
    } catch (error) {
      console.error('Error al leer de MongoDB, fallback a Oracle:', error);
    }

    // Fallback a Oracle si MongoDB falla o no tiene datos
    const usuario = await this.usuarioRepository.findByEmail(email);
    if (!usuario) {
      throw new NotFoundException(
        `No se encontró un usuario con el email ${email}`,
      );
    }
    return usuario;
  }

  async findByTipoUsuario(tipoUsuario: string): Promise<any[]> {
    try {
      // Intentar leer desde MongoDB (más rápido)
      const usuariosMongoDb =
        await this.usuarioReadModel.findByTipoUsuario(tipoUsuario);
      if (usuariosMongoDb && usuariosMongoDb.length > 0) {
        return usuariosMongoDb;
      }
    } catch (error) {
      console.error('Error al leer de MongoDB, fallback a Oracle:', error);
    }

    // Fallback a Oracle si MongoDB falla o no tiene datos
    return this.usuarioRepository.findByTipoUsuario(tipoUsuario);
  }

  async update(
    id: number,
    updateUsuarioDto: UpdateUsuarioDto,
  ): Promise<Usuario> {
    // Verificar si el usuario existe
    const usuario = await this.usuarioRepository.findOne({ where: { id } });
    if (!usuario) {
      throw new NotFoundException(`No se encontró un usuario con el ID ${id}`);
    }

    // Si se está actualizando el email, verificar que no exista otro usuario con ese email
    if (updateUsuarioDto.email && updateUsuarioDto.email !== usuario.email) {
      const existeEmail = await this.usuarioRepository.findByEmail(
        updateUsuarioDto.email,
      );
      if (existeEmail) {
        throw new ConflictException(
          `Ya existe un usuario con el email ${updateUsuarioDto.email}`,
        );
      }
    }

    // Actualizar el usuario en Oracle
    this.usuarioRepository.merge(usuario, updateUsuarioDto);
    const usuarioActualizado = await this.usuarioRepository.save(usuario);

    // Publicar evento para sincronización con MongoDB
    await this.eventBus.publish({
      name: 'usuario.updated',
      data: usuarioActualizado,
      timestamp: new Date(),
      aggregateId: usuarioActualizado.id,
    });

    return usuarioActualizado;
  }

  async remove(id: number): Promise<void> {
    const usuario = await this.usuarioRepository.findOne({ where: { id } });
    if (!usuario) {
      throw new NotFoundException(`No se encontró un usuario con el ID ${id}`);
    }

    await this.usuarioRepository.remove(usuario);

    // Publicar evento para sincronización con MongoDB
    await this.eventBus.publish({
      name: 'usuario.deleted',
      data: { id },
      timestamp: new Date(),
      aggregateId: id,
    });
  }
}
