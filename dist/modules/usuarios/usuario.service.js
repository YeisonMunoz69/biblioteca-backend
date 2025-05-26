"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UsuarioService = void 0;
const common_1 = require("@nestjs/common");
const usuario_repository_1 = require("./repositories/usuario.repository");
const event_bus_service_1 = require("../../common/events/event-bus.service");
const usuario_read_model_1 = require("./read-models/usuario.read-model");
let UsuarioService = class UsuarioService {
    constructor(usuarioRepository, usuarioReadModel, eventBus) {
        this.usuarioRepository = usuarioRepository;
        this.usuarioReadModel = usuarioReadModel;
        this.eventBus = eventBus;
    }
    async create(createUsuarioDto) {
        const existeEmail = await this.usuarioRepository.findByEmail(createUsuarioDto.email);
        if (existeEmail) {
            throw new common_1.ConflictException(`Ya existe un usuario con el email ${createUsuarioDto.email}`);
        }
        const usuario = this.usuarioRepository.create({
            ...createUsuarioDto,
            fechaRegistro: new Date(),
        });
        const usuarioCreado = await this.usuarioRepository.save(usuario);
        await this.eventBus.publish({
            name: 'usuario.created',
            data: usuarioCreado,
            timestamp: new Date(),
            aggregateId: usuarioCreado.id,
        });
        return usuarioCreado;
    }
    async findAll() {
        try {
            const usuariosMongoDb = await this.usuarioReadModel.findAll();
            if (usuariosMongoDb && usuariosMongoDb.length > 0) {
                return usuariosMongoDb;
            }
        }
        catch (error) {
            console.error('Error al leer de MongoDB, fallback a Oracle:', error);
        }
        return this.usuarioRepository.find();
    }
    async findOne(id) {
        try {
            const usuarioMongoDb = await this.usuarioReadModel.findOne(id);
            if (usuarioMongoDb) {
                return usuarioMongoDb;
            }
        }
        catch (error) {
            console.error('Error al leer de MongoDB, fallback a Oracle:', error);
        }
        const usuario = await this.usuarioRepository.findOne({ where: { id } });
        if (!usuario) {
            throw new common_1.NotFoundException(`No se encontró un usuario con el ID ${id}`);
        }
        return usuario;
    }
    async findByEmail(email) {
        try {
            const usuarioMongoDb = await this.usuarioReadModel.findByEmail(email);
            if (usuarioMongoDb) {
                return usuarioMongoDb;
            }
        }
        catch (error) {
            console.error('Error al leer de MongoDB, fallback a Oracle:', error);
        }
        const usuario = await this.usuarioRepository.findByEmail(email);
        if (!usuario) {
            throw new common_1.NotFoundException(`No se encontró un usuario con el email ${email}`);
        }
        return usuario;
    }
    async findByTipoUsuario(tipoUsuario) {
        try {
            const usuariosMongoDb = await this.usuarioReadModel.findByTipoUsuario(tipoUsuario);
            if (usuariosMongoDb && usuariosMongoDb.length > 0) {
                return usuariosMongoDb;
            }
        }
        catch (error) {
            console.error('Error al leer de MongoDB, fallback a Oracle:', error);
        }
        return this.usuarioRepository.findByTipoUsuario(tipoUsuario);
    }
    async update(id, updateUsuarioDto) {
        const usuario = await this.usuarioRepository.findOne({ where: { id } });
        if (!usuario) {
            throw new common_1.NotFoundException(`No se encontró un usuario con el ID ${id}`);
        }
        if (updateUsuarioDto.email && updateUsuarioDto.email !== usuario.email) {
            const existeEmail = await this.usuarioRepository.findByEmail(updateUsuarioDto.email);
            if (existeEmail) {
                throw new common_1.ConflictException(`Ya existe un usuario con el email ${updateUsuarioDto.email}`);
            }
        }
        this.usuarioRepository.merge(usuario, updateUsuarioDto);
        const usuarioActualizado = await this.usuarioRepository.save(usuario);
        await this.eventBus.publish({
            name: 'usuario.updated',
            data: usuarioActualizado,
            timestamp: new Date(),
            aggregateId: usuarioActualizado.id,
        });
        return usuarioActualizado;
    }
    async remove(id) {
        const usuario = await this.usuarioRepository.findOne({ where: { id } });
        if (!usuario) {
            throw new common_1.NotFoundException(`No se encontró un usuario con el ID ${id}`);
        }
        await this.usuarioRepository.remove(usuario);
        await this.eventBus.publish({
            name: 'usuario.deleted',
            data: { id },
            timestamp: new Date(),
            aggregateId: id,
        });
    }
};
exports.UsuarioService = UsuarioService;
exports.UsuarioService = UsuarioService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [usuario_repository_1.UsuarioRepository,
        usuario_read_model_1.UsuarioReadModel,
        event_bus_service_1.EventBusService])
], UsuarioService);
//# sourceMappingURL=usuario.service.js.map