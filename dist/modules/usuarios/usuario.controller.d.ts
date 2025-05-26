import { UsuarioService } from './usuario.service';
import { CreateUsuarioDto } from './dto/create-usuario.dto';
import { UpdateUsuarioDto } from './dto/update-usuario.dto';
import { Usuario } from './entities/usuario.entity';
import { UsuarioReadModel } from './read-models/usuario.read-model';
export declare class UsuarioController {
    private readonly usuarioService;
    private readonly usuarioReadModel;
    constructor(usuarioService: UsuarioService, usuarioReadModel: UsuarioReadModel);
    create(createUsuarioDto: CreateUsuarioDto): Promise<Usuario>;
    findAll(tipoUsuario?: string): Promise<any[]>;
    search(query: string): Promise<any[]>;
    findWithPrestamosActivos(): Promise<any[]>;
    findOne(id: number): Promise<any>;
    findByEmail(email: string): Promise<any>;
    update(id: number, updateUsuarioDto: UpdateUsuarioDto): Promise<Usuario>;
    remove(id: number): Promise<void>;
}
