import { Usuario } from './entities/usuario.entity';
import { UsuarioRepository } from './repositories/usuario.repository';
import { CreateUsuarioDto } from './dto/create-usuario.dto';
import { UpdateUsuarioDto } from './dto/update-usuario.dto';
import { EventBusService } from '../../common/events/event-bus.service';
import { UsuarioReadModel } from './read-models/usuario.read-model';
export declare class UsuarioService {
    private usuarioRepository;
    private usuarioReadModel;
    private eventBus;
    constructor(usuarioRepository: UsuarioRepository, usuarioReadModel: UsuarioReadModel, eventBus: EventBusService);
    create(createUsuarioDto: CreateUsuarioDto): Promise<Usuario>;
    findAll(): Promise<Usuario[] | any[]>;
    findOne(id: number): Promise<any>;
    findByEmail(email: string): Promise<any>;
    findByTipoUsuario(tipoUsuario: string): Promise<any[]>;
    update(id: number, updateUsuarioDto: UpdateUsuarioDto): Promise<Usuario>;
    remove(id: number): Promise<void>;
}
