import { Injectable } from '@nestjs/common';
import { DataSource, Repository } from 'typeorm';
import { Usuario } from '../entities/usuario.entity';

@Injectable()
export class UsuarioRepository extends Repository<Usuario> {
  constructor(private dataSource: DataSource) {
    super(Usuario, dataSource.createEntityManager());
  }

  async findByEmail(email: string): Promise<Usuario> {
    return this.findOne({ where: { email } });
  }

  async findByTipoUsuario(tipoUsuario: string): Promise<Usuario[]> {
    return this.find({ where: { tipoUsuario } });
  }

  async findWithPrestamosActivos(): Promise<Usuario[]> {
    return this.createQueryBuilder('usuario')
      .innerJoin('usuario.prestamos', 'prestamo')
      .where('prestamo.estado = :estado', { estado: 'activo' })
      .getMany();
  }
}
