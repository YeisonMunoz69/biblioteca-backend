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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UsuarioSyncService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const event_bus_service_1 = require("../../../common/events/event-bus.service");
const usuario_repository_1 = require("../repositories/usuario.repository");
const usuario_schema_1 = require("../schemas/usuario.schema");
const prestamo_repository_1 = require("../../prestamos/repositories/prestamo.repository");
let UsuarioSyncService = class UsuarioSyncService {
    constructor(eventBus, usuarioRepository, prestamoRepository, usuarioModel) {
        this.eventBus = eventBus;
        this.usuarioRepository = usuarioRepository;
        this.prestamoRepository = prestamoRepository;
        this.usuarioModel = usuarioModel;
    }
    onModuleInit() {
        this.eventBus.subscribe('usuario.created', (data) => this.handleUsuarioCreated(data));
        this.eventBus.subscribe('usuario.updated', (data) => this.handleUsuarioUpdated(data));
        this.eventBus.subscribe('usuario.deleted', (data) => this.handleUsuarioDeleted(data));
        this.eventBus.subscribe('prestamo.created', (data) => this.handlePrestamoCreated(data));
        this.eventBus.subscribe('prestamo.updated', (data) => this.handlePrestamoUpdated(data));
        this.eventBus.subscribe('prestamo.devuelto', (data) => this.handlePrestamoDevuelto(data));
        this.syncAll();
    }
    async syncAll() {
        try {
            console.log('Iniciando sincronización completa de usuarios...');
            const usuarios = await this.usuarioRepository.find({
                relations: ['prestamos'],
            });
            for (const usuario of usuarios) {
                await this.syncUsuario(usuario);
            }
            console.log(`Sincronización completa: ${usuarios.length} usuarios`);
        }
        catch (error) {
            console.error('Error en sincronización completa de usuarios:', error);
        }
    }
    async syncUsuario(usuario) {
        try {
            const prestamosActivos = await this.prestamoRepository.findPrestamosActivosByUsuario(usuario.id);
            const prestamosAtrasados = await this.prestamoRepository.findPrestamosAtrasadosByUsuario(usuario.id);
            const existingUser = await this.usuarioModel.findOne({
                email: usuario.email,
                id: { $ne: usuario.id },
            });
            if (existingUser) {
                console.warn(`Email duplicado detectado: ${usuario.email}. Usuario ID: ${usuario.id}, Usuario existente ID: ${existingUser.id}`);
                const uniqueEmail = `${usuario.email}#${usuario.id}`;
                console.warn(`Modificando email a: ${uniqueEmail} para evitar duplicación`);
                await this.usuarioModel.findOneAndUpdate({ id: usuario.id }, {
                    email: uniqueEmail,
                }, { upsert: true, new: true });
            }
            else {
                await this.usuarioModel.findOneAndUpdate({ id: usuario.id }, {}, { upsert: true, new: true });
            }
            const estadisticas = {
                totalPrestamos: usuario.prestamos?.length || 0,
                prestamosActivos: prestamosActivos.length,
                prestamosVencidos: prestamosAtrasados.length,
                ultimaActividad: new Date(),
            };
            await this.usuarioModel.findOneAndUpdate({ id: usuario.id }, {
                id: usuario.id,
                nombre: usuario.nombre,
                apellido: usuario.apellido,
                email: usuario.email,
                telefono: usuario.telefono,
                tipoUsuario: usuario.tipoUsuario,
                fechaRegistro: usuario.fechaRegistro,
                nombreCompleto: `${usuario.nombre} ${usuario.apellido}`,
                prestamosActivos: prestamosActivos,
                historialPrestamos: usuario.prestamos,
                estadisticas,
            }, { upsert: true, new: true });
            return true;
        }
        catch (error) {
            console.error(`Error sincronizando usuario ID ${usuario.id}:`, error);
            return false;
        }
    }
    async handleUsuarioCreated(data) {
        const usuario = await this.usuarioRepository.findOne({
            where: { id: data.id },
            relations: ['prestamos'],
        });
        if (usuario) {
            await this.syncUsuario(usuario);
        }
    }
    async handleUsuarioUpdated(data) {
        const usuario = await this.usuarioRepository.findOne({
            where: { id: data.id },
            relations: ['prestamos'],
        });
        if (usuario) {
            await this.syncUsuario(usuario);
        }
    }
    async handleUsuarioDeleted(data) {
        await this.usuarioModel.deleteOne({ id: data.id });
    }
    async handlePrestamoCreated(data) {
        const usuario = await this.usuarioRepository.findOne({
            where: { id: data.usuarioId },
            relations: ['prestamos'],
        });
        if (usuario) {
            await this.syncUsuario(usuario);
        }
    }
    async handlePrestamoUpdated(data) {
        const usuario = await this.usuarioRepository.findOne({
            where: { id: data.usuarioId },
            relations: ['prestamos'],
        });
        if (usuario) {
            await this.syncUsuario(usuario);
        }
    }
    async handlePrestamoDevuelto(data) {
        const usuario = await this.usuarioRepository.findOne({
            where: { id: data.usuarioId },
            relations: ['prestamos'],
        });
        if (usuario) {
            await this.syncUsuario(usuario);
        }
    }
};
exports.UsuarioSyncService = UsuarioSyncService;
exports.UsuarioSyncService = UsuarioSyncService = __decorate([
    (0, common_1.Injectable)(),
    __param(3, (0, mongoose_1.InjectModel)(usuario_schema_1.UsuarioDocument.name)),
    __metadata("design:paramtypes", [event_bus_service_1.EventBusService,
        usuario_repository_1.UsuarioRepository,
        prestamo_repository_1.PrestamoRepository,
        mongoose_2.Model])
], UsuarioSyncService);
//# sourceMappingURL=usuario.sync.service.js.map