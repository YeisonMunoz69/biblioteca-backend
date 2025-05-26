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
exports.EditorialSyncService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const event_bus_service_1 = require("../../../common/events/event-bus.service");
const editorial_repository_1 = require("../repositories/editorial.repository");
const editorial_schema_1 = require("../schemas/editorial.schema");
let EditorialSyncService = class EditorialSyncService {
    constructor(eventBus, editorialRepository, editorialModel) {
        this.eventBus = eventBus;
        this.editorialRepository = editorialRepository;
        this.editorialModel = editorialModel;
    }
    onModuleInit() {
        this.eventBus.subscribe('editorial.created', (data) => this.handleEditorialCreated(data));
        this.eventBus.subscribe('editorial.updated', (data) => this.handleEditorialUpdated(data));
        this.eventBus.subscribe('editorial.deleted', (data) => this.handleEditorialDeleted(data));
        this.eventBus.subscribe('libro.created', (data) => this.handleLibroCreated(data));
        this.eventBus.subscribe('libro.updated', (data) => this.handleLibroUpdated(data));
        this.syncAll();
    }
    async syncAll() {
        try {
            console.log('Iniciando sincronización completa de editoriales...');
            const editoriales = await this.editorialRepository.find({
                relations: ['libros'],
            });
            for (const editorial of editoriales) {
                await this.syncEditorial(editorial);
            }
            console.log(`Sincronización completa: ${editoriales.length} editoriales`);
        }
        catch (error) {
            console.error('Error en sincronización completa de editoriales:', error);
        }
    }
    async syncEditorial(editorial) {
        try {
            if (!editorial)
                return false;
            if (!editorial.libros) {
                editorial = await this.editorialRepository.findOne({
                    where: { id: editorial.id },
                    relations: ['libros'],
                });
                if (!editorial)
                    return false;
            }
            const libros = editorial.libros?.map((libro) => ({
                id: libro.id,
                titulo: libro.titulo,
                isbn: libro.isbn,
                anioPublicacion: libro.anioPublicacion,
            })) || [];
            const totalLibros = libros.length;
            const paisesSet = new Set();
            if (editorial.pais) {
                paisesSet.add(editorial.pais);
            }
            const paisesOperacion = Array.from(paisesSet);
            const aniosMap = new Map();
            libros.forEach((libro) => {
                if (libro.anioPublicacion) {
                    const count = aniosMap.get(libro.anioPublicacion) || 0;
                    aniosMap.set(libro.anioPublicacion, count + 1);
                }
            });
            const aniosMasPublicados = Array.from(aniosMap.entries())
                .map(([anio, cantidad]) => ({ anio, cantidad }))
                .sort((a, b) => b.cantidad - a.cantidad)
                .slice(0, 5);
            await this.editorialModel.findOneAndUpdate({ id: editorial.id }, {
                id: editorial.id,
                nombre: editorial.nombre,
                pais: editorial.pais,
                sitioWeb: editorial.sitioWeb,
                libros,
                estadisticas: {
                    totalLibros,
                    paisesOperacion,
                    aniosMasPublicados,
                },
            }, { upsert: true, new: true });
            return true;
        }
        catch (error) {
            console.error(`Error sincronizando editorial ID ${editorial?.id}:`, error);
            return false;
        }
    }
    async handleEditorialCreated(data) {
        const editorial = await this.editorialRepository.findOne({
            where: { id: data.id },
            relations: ['libros'],
        });
        if (editorial) {
            await this.syncEditorial(editorial);
        }
    }
    async handleEditorialUpdated(data) {
        const editorial = await this.editorialRepository.findOne({
            where: { id: data.id },
            relations: ['libros'],
        });
        if (editorial) {
            await this.syncEditorial(editorial);
        }
    }
    async handleEditorialDeleted(data) {
        await this.editorialModel.deleteOne({ id: data.id });
    }
    async handleLibroCreated(data) {
        if (data.editorialId) {
            const editorial = await this.editorialRepository.findOne({
                where: { id: data.editorialId },
                relations: ['libros'],
            });
            if (editorial) {
                await this.syncEditorial(editorial);
            }
        }
    }
    async handleLibroUpdated(data) {
        if (data.editorialId) {
            const editorial = await this.editorialRepository.findOne({
                where: { id: data.editorialId },
                relations: ['libros'],
            });
            if (editorial) {
                await this.syncEditorial(editorial);
            }
        }
    }
};
exports.EditorialSyncService = EditorialSyncService;
exports.EditorialSyncService = EditorialSyncService = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, mongoose_1.InjectModel)(editorial_schema_1.EditorialDocument.name)),
    __metadata("design:paramtypes", [event_bus_service_1.EventBusService,
        editorial_repository_1.EditorialRepository,
        mongoose_2.Model])
], EditorialSyncService);
//# sourceMappingURL=editorial.sync.service.js.map