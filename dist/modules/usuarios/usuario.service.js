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
let UsuarioService = class UsuarioService {
    constructor(usuarioRepository) {
        this.usuarioRepository = usuarioRepository;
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
        return this.usuarioRepository.save(usuario);
    }
    async findAll() {
        return this.usuarioRepository.find();
    }
    async findOne(id) {
        const usuario = await this.usuarioRepository.findOne({ where: { id } });
        if (!usuario) {
            throw new common_1.NotFoundException(`No se encontró un usuario con el ID ${id}`);
        }
        return usuario;
    }
    async findByEmail(email) {
        const usuario = await this.usuarioRepository.findByEmail(email);
        if (!usuario) {
            throw new common_1.NotFoundException(`No se encontró un usuario con el email ${email}`);
        }
        return usuario;
    }
    async findByTipoUsuario(tipoUsuario) {
        return this.usuarioRepository.findByTipoUsuario(tipoUsuario);
    }
    async update(id, updateUsuarioDto) {
        const usuario = await this.findOne(id);
        if (updateUsuarioDto.email && updateUsuarioDto.email !== usuario.email) {
            const existeEmail = await this.usuarioRepository.findByEmail(updateUsuarioDto.email);
            if (existeEmail) {
                throw new common_1.ConflictException(`Ya existe un usuario con el email ${updateUsuarioDto.email}`);
            }
        }
        this.usuarioRepository.merge(usuario, updateUsuarioDto);
        return this.usuarioRepository.save(usuario);
    }
    async remove(id) {
        const usuario = await this.findOne(id);
        await this.usuarioRepository.remove(usuario);
    }
};
exports.UsuarioService = UsuarioService;
exports.UsuarioService = UsuarioService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [usuario_repository_1.UsuarioRepository])
], UsuarioService);
//# sourceMappingURL=usuario.service.js.map