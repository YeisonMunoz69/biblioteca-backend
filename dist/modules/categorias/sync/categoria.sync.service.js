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
exports.CategoriaSyncService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const event_bus_service_1 = require("../../../common/events/event-bus.service");
const categoria_repository_1 = require("../repositories/categoria.repository");
const categoria_schema_1 = require("../schemas/categoria.schema");
let CategoriaSyncService = class CategoriaSyncService {
    constructor(eventBus, categoriaRepository, categoriaModel) {
        this.eventBus = eventBus;
        this.categoriaRepository = categoriaRepository;
        this.categoriaModel = categoriaModel;
    }
    onModuleInit() {
        this.eventBus.subscribe('categoria.created', (data) => this.handleCategoriaCreated(data));
        this.eventBus.subscribe('categoria.updated', (data) => this.handleCategoriaUpdated(data));
        this.eventBus.subscribe('categoria.deleted', (data) => this.handleCategoriaDeleted(data));
        this.eventBus.subscribe('libro.created', (data) => this.handleLibroCreated(data));
        this.eventBus.subscribe('libro.updated', (data) => this.handleLibroUpdated(data));
        this.syncAll();
    }
    async syncAll() {
        try {
            console.log('Iniciando sincronización completa de categorías...');
            const categorias = await this.categoriaRepository.find({
                relations: ['categoriaPadre', 'subcategorias', 'libros'],
            });
            for (const categoria of categorias) {
                await this.syncCategoria(categoria);
            }
            await this.actualizarRutasCompletas();
            console.log(`Sincronización completa: ${categorias.length} categorías`);
        }
        catch (error) {
            console.error('Error en sincronización completa de categorías:', error);
        }
    }
    async syncCategoria(categoria) {
        try {
            if (!categoria)
                return false;
            if (!categoria.subcategorias || !categoria.libros) {
                categoria = await this.categoriaRepository.findOne({
                    where: { id: categoria.id },
                    relations: ['categoriaPadre', 'subcategorias', 'libros'],
                });
                if (!categoria)
                    return false;
            }
            const nivel = categoria.categoriaPadreId ? 1 : 0;
            const totalLibros = categoria.libros?.length || 0;
            const totalSubcategorias = categoria.subcategorias?.length || 0;
            await this.categoriaModel.findOneAndUpdate({ id: categoria.id }, {
                id: categoria.id,
                nombre: categoria.nombre,
                descripcion: categoria.descripcion,
                categoriaPadreId: categoria.categoriaPadreId,
                categoriaPadre: categoria.categoriaPadre
                    ? {
                        id: categoria.categoriaPadre.id,
                        nombre: categoria.categoriaPadre.nombre,
                    }
                    : null,
                subcategorias: categoria.subcategorias?.map((subcat) => ({
                    id: subcat.id,
                    nombre: subcat.nombre,
                })) || [],
                libros: categoria.libros?.map((libro) => ({
                    id: libro.id,
                    titulo: libro.titulo,
                    isbn: libro.isbn,
                })) || [],
                nivel,
                estadisticas: {
                    totalLibros,
                    totalSubcategorias,
                },
            }, { upsert: true, new: true });
            return true;
        }
        catch (error) {
            console.error(`Error sincronizando categoría ID ${categoria?.id}:`, error);
            return false;
        }
    }
    async actualizarRutasCompletas() {
        const categorias = await this.categoriaModel.find().exec();
        const categoriasMap = new Map();
        for (const cat of categorias) {
            categoriasMap.set(cat.id, cat);
        }
        for (const categoria of categorias) {
            const ruta = this.construirRutaCompleta(categoria, categoriasMap);
            await this.categoriaModel.updateOne({ id: categoria.id }, { rutaCompleta: ruta });
        }
    }
    construirRutaCompleta(categoria, categoriasMap) {
        if (!categoria.categoriaPadreId) {
            return categoria.nombre;
        }
        const categoriaPadre = categoriasMap.get(categoria.categoriaPadreId);
        if (!categoriaPadre) {
            return categoria.nombre;
        }
        const rutaPadre = this.construirRutaCompleta(categoriaPadre, categoriasMap);
        return `${rutaPadre} > ${categoria.nombre}`;
    }
    async handleCategoriaCreated(data) {
        const categoria = await this.categoriaRepository.findOne({
            where: { id: data.id },
            relations: ['categoriaPadre', 'subcategorias', 'libros'],
        });
        if (categoria) {
            await this.syncCategoria(categoria);
            await this.actualizarRutasCompletas();
        }
    }
    async handleCategoriaUpdated(data) {
        const categoria = await this.categoriaRepository.findOne({
            where: { id: data.id },
            relations: ['categoriaPadre', 'subcategorias', 'libros'],
        });
        if (categoria) {
            await this.syncCategoria(categoria);
            await this.actualizarRutasCompletas();
        }
    }
    async handleCategoriaDeleted(data) {
        await this.categoriaModel.deleteOne({ id: data.id });
        await this.actualizarRutasCompletas();
    }
    async handleLibroCreated(data) {
        if (data.categoriasIds && data.categoriasIds.length > 0) {
            for (const categoriaId of data.categoriasIds) {
                const categoria = await this.categoriaRepository.findOne({
                    where: { id: categoriaId },
                    relations: ['categoriaPadre', 'subcategorias', 'libros'],
                });
                if (categoria) {
                    await this.syncCategoria(categoria);
                }
            }
        }
    }
    async handleLibroUpdated(data) {
        if (data.categoriasIds && data.categoriasIds.length > 0) {
            for (const categoriaId of data.categoriasIds) {
                const categoria = await this.categoriaRepository.findOne({
                    where: { id: categoriaId },
                    relations: ['categoriaPadre', 'subcategorias', 'libros'],
                });
                if (categoria) {
                    await this.syncCategoria(categoria);
                }
            }
        }
    }
};
exports.CategoriaSyncService = CategoriaSyncService;
exports.CategoriaSyncService = CategoriaSyncService = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, mongoose_1.InjectModel)(categoria_schema_1.CategoriaDocument.name)),
    __metadata("design:paramtypes", [event_bus_service_1.EventBusService,
        categoria_repository_1.CategoriaRepository,
        mongoose_2.Model])
], CategoriaSyncService);
//# sourceMappingURL=categoria.sync.service.js.map