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
exports.AutorSyncService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const event_bus_service_1 = require("../../../common/events/event-bus.service");
const autor_repository_1 = require("../repositories/autor.repository");
const autor_schema_1 = require("../schemas/autor.schema");
let AutorSyncService = class AutorSyncService {
    constructor(eventBus, autorRepository, autorModel) {
        this.eventBus = eventBus;
        this.autorRepository = autorRepository;
        this.autorModel = autorModel;
    }
    onModuleInit() {
        this.eventBus.subscribe('autor.created', (data) => this.handleAutorCreated(data));
        this.eventBus.subscribe('autor.updated', (data) => this.handleAutorUpdated(data));
        this.eventBus.subscribe('autor.deleted', (data) => this.handleAutorDeleted(data));
        this.eventBus.subscribe('libro.created', (data) => this.handleLibroCreated(data));
        this.eventBus.subscribe('libro.updated', (data) => this.handleLibroUpdated(data));
        this.syncAll();
    }
    async syncAll() {
        try {
            console.log('Iniciando sincronización completa de autores...');
            const autores = await this.autorRepository.find({
                relations: ['libros'],
            });
            for (const autor of autores) {
                await this.syncAutor(autor);
            }
            console.log(`Sincronización completa: ${autores.length} autores`);
        }
        catch (error) {
            console.error('Error en sincronización completa de autores:', error);
        }
    }
    async syncAutor(autor) {
        try {
            if (!autor)
                return false;
            if (!autor.libros) {
                autor = await this.autorRepository.findOne({
                    where: { id: autor.id },
                    relations: ['libros'],
                });
                if (!autor)
                    return false;
            }
            const libros = autor.libros?.map((libro) => ({
                id: libro.id,
                titulo: libro.titulo,
                isbn: libro.isbn,
                anioPublicacion: libro.anioPublicacion,
            })) || [];
            const librosMasRecientes = [...libros]
                .sort((a, b) => (b.anioPublicacion || 0) - (a.anioPublicacion || 0))
                .slice(0, 3);
            await this.autorModel.findOneAndUpdate({ id: autor.id }, {
                id: autor.id,
                nombre: autor.nombre,
                apellido: autor.apellido,
                nacionalidad: autor.nacionalidad,
                fechaNacimiento: autor.fechaNacimiento,
                nombreCompleto: `${autor.nombre} ${autor.apellido}`,
                libros,
                estadisticas: {
                    totalLibros: libros.length,
                    librosMasRecientes,
                },
            }, { upsert: true, new: true });
            return true;
        }
        catch (error) {
            console.error(`Error sincronizando autor ID ${autor?.id}:`, error);
            return false;
        }
    }
    async handleAutorCreated(data) {
        const autor = await this.autorRepository.findOne({
            where: { id: data.id },
            relations: ['libros'],
        });
        if (autor) {
            await this.syncAutor(autor);
        }
    }
    async handleAutorUpdated(data) {
        const autor = await this.autorRepository.findOne({
            where: { id: data.id },
            relations: ['libros'],
        });
        if (autor) {
            await this.syncAutor(autor);
        }
    }
    async handleAutorDeleted(data) {
        await this.autorModel.deleteOne({ id: data.id });
    }
    async handleLibroCreated(data) {
        if (data.autoresIds && data.autoresIds.length > 0) {
            for (const autorId of data.autoresIds) {
                const autor = await this.autorRepository.findOne({
                    where: { id: autorId },
                    relations: ['libros'],
                });
                if (autor) {
                    await this.syncAutor(autor);
                }
            }
        }
    }
    async handleLibroUpdated(data) {
        if (data.autoresIds && data.autoresIds.length > 0) {
            for (const autorId of data.autoresIds) {
                const autor = await this.autorRepository.findOne({
                    where: { id: autorId },
                    relations: ['libros'],
                });
                if (autor) {
                    await this.syncAutor(autor);
                }
            }
        }
    }
};
exports.AutorSyncService = AutorSyncService;
exports.AutorSyncService = AutorSyncService = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, mongoose_1.InjectModel)(autor_schema_1.AutorDocument.name)),
    __metadata("design:paramtypes", [event_bus_service_1.EventBusService,
        autor_repository_1.AutorRepository,
        mongoose_2.Model])
], AutorSyncService);
//# sourceMappingURL=autor.sync.service.js.map