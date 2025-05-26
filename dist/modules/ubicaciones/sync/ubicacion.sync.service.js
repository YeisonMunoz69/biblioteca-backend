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
exports.UbicacionSyncService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const event_bus_service_1 = require("../../../common/events/event-bus.service");
const ubicacion_repository_1 = require("../repositories/ubicacion.repository");
const ubicacion_schema_1 = require("../schemas/ubicacion.schema");
const ejemplar_repository_1 = require("../../ejemplares/repositories/ejemplar.repository");
let UbicacionSyncService = class UbicacionSyncService {
    constructor(eventBus, ubicacionRepository, ejemplarRepository, ubicacionModel) {
        this.eventBus = eventBus;
        this.ubicacionRepository = ubicacionRepository;
        this.ejemplarRepository = ejemplarRepository;
        this.ubicacionModel = ubicacionModel;
    }
    onModuleInit() {
        this.eventBus.subscribe('ubicacion.created', (data) => this.handleUbicacionCreated(data));
        this.eventBus.subscribe('ubicacion.updated', (data) => this.handleUbicacionUpdated(data));
        this.eventBus.subscribe('ubicacion.deleted', (data) => this.handleUbicacionDeleted(data));
        this.eventBus.subscribe('ejemplar.created', (data) => this.handleEjemplarCreated(data));
        this.eventBus.subscribe('ejemplar.updated', (data) => this.handleEjemplarUpdated(data));
        this.eventBus.subscribe('ejemplar.deleted', (data) => this.handleEjemplarDeleted(data));
        this.syncAll();
    }
    async syncAll() {
        try {
            console.log('Iniciando sincronización completa de ubicaciones...');
            const ubicaciones = await this.ubicacionRepository.find();
            for (const ubicacion of ubicaciones) {
                await this.syncUbicacion(ubicacion);
            }
            console.log(`Sincronización completa: ${ubicaciones.length} ubicaciones`);
        }
        catch (error) {
            console.error('Error en sincronización completa de ubicaciones:', error);
        }
    }
    async syncUbicacion(ubicacion) {
        try {
            if (!ubicacion)
                return false;
            const ejemplares = await this.ejemplarRepository.findByUbicacion(ubicacion.id);
            const ejemplaresData = ejemplares.map((ejemplar) => ({
                id: ejemplar.id,
                estado: ejemplar.estado,
                libro: ejemplar.libro
                    ? {
                        id: ejemplar.libro.id,
                        titulo: ejemplar.libro.titulo,
                        isbn: ejemplar.libro.isbn,
                    }
                    : null,
            }));
            const totalEjemplares = ejemplares.length;
            const ejemplaresDisponibles = ejemplares.filter((e) => e.estado === 'disponible').length;
            const ejemplaresPrestados = ejemplares.filter((e) => e.estado === 'prestado').length;
            const ejemplaresEnReparacion = ejemplares.filter((e) => e.estado === 'en reparación').length;
            const categoriasMap = new Map();
            for (const ejemplar of ejemplares) {
                if (ejemplar.libro && ejemplar.libro.categorias) {
                    for (const categoria of ejemplar.libro.categorias) {
                        const count = categoriasMap.get(categoria.id) || 0;
                        categoriasMap.set(categoria.id, count + 1);
                        if (!categoriasMap.has(`nombre-${categoria.id}`)) {
                            categoriasMap.set(`nombre-${categoria.id}`, categoria.nombre);
                        }
                    }
                }
            }
            const categoriasMasComunes = Array.from(categoriasMap.keys())
                .filter((key) => typeof key === 'number')
                .map((id) => ({
                id,
                nombre: categoriasMap.get(`nombre-${id}`),
                cantidad: categoriasMap.get(id),
            }))
                .sort((a, b) => b.cantidad - a.cantidad)
                .slice(0, 5);
            const partes = [];
            if (ubicacion.edificio)
                partes.push(`Edificio ${ubicacion.edificio}`);
            if (ubicacion.piso)
                partes.push(`Piso ${ubicacion.piso}`);
            if (ubicacion.seccion)
                partes.push(`Sección ${ubicacion.seccion}`);
            if (ubicacion.estanteria)
                partes.push(`Estantería ${ubicacion.estanteria}`);
            const ubicacionCompleta = partes.join(' > ');
            await this.ubicacionModel.findOneAndUpdate({ id: ubicacion.id }, {
                id: ubicacion.id,
                edificio: ubicacion.edificio,
                piso: ubicacion.piso,
                seccion: ubicacion.seccion,
                estanteria: ubicacion.estanteria,
                descripcion: ubicacion.descripcion,
                ejemplares: ejemplaresData,
                ubicacionCompleta,
                estadisticas: {
                    totalEjemplares,
                    ejemplaresDisponibles,
                    ejemplaresPrestados,
                    ejemplaresEnReparacion,
                    categoriasMasComunes,
                },
            }, { upsert: true, new: true });
            return true;
        }
        catch (error) {
            console.error(`Error sincronizando ubicación ID ${ubicacion?.id}:`, error);
            return false;
        }
    }
    async handleUbicacionCreated(data) {
        const ubicacion = await this.ubicacionRepository.findOne({
            where: { id: data.id },
        });
        if (ubicacion) {
            await this.syncUbicacion(ubicacion);
        }
    }
    async handleUbicacionUpdated(data) {
        const ubicacion = await this.ubicacionRepository.findOne({
            where: { id: data.id },
        });
        if (ubicacion) {
            await this.syncUbicacion(ubicacion);
        }
    }
    async handleUbicacionDeleted(data) {
        await this.ubicacionModel.deleteOne({ id: data.id });
    }
    async handleEjemplarCreated(data) {
        const ejemplar = await this.ejemplarRepository.findOne({
            where: { id: data.id },
            relations: ['ubicacion'],
        });
        if (ejemplar && ejemplar.ubicacionId) {
            const ubicacion = await this.ubicacionRepository.findOne({
                where: { id: ejemplar.ubicacionId },
            });
            if (ubicacion) {
                await this.syncUbicacion(ubicacion);
            }
        }
    }
    async handleEjemplarUpdated(data) {
        const ejemplar = await this.ejemplarRepository.findOne({
            where: { id: data.id },
        });
        if (ejemplar && ejemplar.ubicacionId) {
            const ubicacion = await this.ubicacionRepository.findOne({
                where: { id: ejemplar.ubicacionId },
            });
            if (ubicacion) {
                await this.syncUbicacion(ubicacion);
            }
        }
    }
    async handleEjemplarDeleted(data) {
        if (data.ubicacionId) {
            const ubicacion = await this.ubicacionRepository.findOne({
                where: { id: data.ubicacionId },
            });
            if (ubicacion) {
                await this.syncUbicacion(ubicacion);
            }
        }
    }
};
exports.UbicacionSyncService = UbicacionSyncService;
exports.UbicacionSyncService = UbicacionSyncService = __decorate([
    (0, common_1.Injectable)(),
    __param(3, (0, mongoose_1.InjectModel)(ubicacion_schema_1.UbicacionDocument.name)),
    __metadata("design:paramtypes", [event_bus_service_1.EventBusService,
        ubicacion_repository_1.UbicacionRepository,
        ejemplar_repository_1.EjemplarRepository,
        mongoose_2.Model])
], UbicacionSyncService);
//# sourceMappingURL=ubicacion.sync.service.js.map