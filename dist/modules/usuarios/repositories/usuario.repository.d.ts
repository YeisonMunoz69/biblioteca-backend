import { DataSource, Repository } from 'typeorm';
import { Usuario } from '../entities/usuario.entity';
export declare class UsuarioRepository extends Repository<Usuario> {
    private dataSource;
    constructor(dataSource: DataSource);
    findByEmail(email: string): Promise<Usuario>;
    findByTipoUsuario(tipoUsuario: string): Promise<Usuario[]>;
    findWithPrestamosActivos(): Promise<Usuario[]>;
}
