import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { Usuario } from './entities/usuario.entity';
import { UsuarioRepository } from './repositories/usuario.repository';
import { CreateUsuarioDto } from './dto/create-usuario.dto';
import { UpdateUsuarioDto } from './dto/update-usuario.dto';

@Injectable()
export class UsuarioService {
  constructor(private usuarioRepository: UsuarioRepository) {}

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

    return this.usuarioRepository.save(usuario);
  }

  async findAll(): Promise<Usuario[]> {
    return this.usuarioRepository.find();
  }

  async findOne(id: number): Promise<Usuario> {
    const usuario = await this.usuarioRepository.findOne({ where: { id } });
    if (!usuario) {
      throw new NotFoundException(`No se encontró un usuario con el ID ${id}`);
    }
    return usuario;
  }

  async findByEmail(email: string): Promise<Usuario> {
    const usuario = await this.usuarioRepository.findByEmail(email);
    if (!usuario) {
      throw new NotFoundException(
        `No se encontró un usuario con el email ${email}`,
      );
    }
    return usuario;
  }

  async findByTipoUsuario(tipoUsuario: string): Promise<Usuario[]> {
    return this.usuarioRepository.findByTipoUsuario(tipoUsuario);
  }

  async update(
    id: number,
    updateUsuarioDto: UpdateUsuarioDto,
  ): Promise<Usuario> {
    // Verificar si el usuario existe
    const usuario = await this.findOne(id);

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

    // Actualizar el usuario
    this.usuarioRepository.merge(usuario, updateUsuarioDto);
    return this.usuarioRepository.save(usuario);
  }

  async remove(id: number): Promise<void> {
    const usuario = await this.findOne(id);
    await this.usuarioRepository.remove(usuario);
  }
}
