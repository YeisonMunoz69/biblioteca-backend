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
exports.CategoriaService = void 0;
const common_1 = require("@nestjs/common");
const categoria_repository_1 = require("./repositories/categoria.repository");
const event_bus_service_1 = require("../../common/events/event-bus.service");
const categoria_read_model_1 = require("./read-models/categoria.read-model");
let CategoriaService = class CategoriaService {
    constructor(categoriaRepository, categoriaReadModel, eventBus) {
        this.categoriaRepository = categoriaRepository;
        this.categoriaReadModel = categoriaReadModel;
        this.eventBus = eventBus;
    }
    async create(createCategoriaDto) {
        if (createCategoriaDto.categoriaPadreId) {
            const categoriaPadre = await this.categoriaRepository.findOne({
                where: { id: createCategoriaDto.categoriaPadreId },
            });
            if (!categoriaPadre) {
                throw new common_1.NotFoundException(`No se encontró la categoría padre con ID ${createCategoriaDto.categoriaPadreId}`);
            }
        }
        const categoria = this.categoriaRepository.create(createCategoriaDto);
        const categoriaCreada = await this.categoriaRepository.save(categoria);
        await this.eventBus.publish({
            name: 'categoria.created',
            data: { id: categoriaCreada.id },
            timestamp: new Date(),
            aggregateId: categoriaCreada.id,
        });
        return categoriaCreada;
    }
    async findAll() {
        try {
            const categoriasMongoDb = await this.categoriaReadModel.findAll();
            if (categoriasMongoDb && categoriasMongoDb.length > 0) {
                return categoriasMongoDb;
            }
        }
        catch (error) {
            console.error('Error al leer de MongoDB, fallback a Oracle:', error);
        }
        return this.categoriaRepository.find();
    }
    async findOne(id) {
        try {
            const categoriaMongoDb = await this.categoriaReadModel.findOne(id);
            if (categoriaMongoDb) {
                return categoriaMongoDb;
            }
        }
        catch (error) {
            console.error('Error al leer de MongoDB, fallback a Oracle:', error);
        }
        const categoria = await this.categoriaRepository.findOne({
            where: { id },
            relations: ['categoriaPadre', 'subcategorias'],
        });
        if (!categoria) {
            throw new common_1.NotFoundException(`No se encontró una categoría con el ID ${id}`);
        }
        return categoria;
    }
    async findCategoriasPrincipales() {
        try {
            const categoriasMongoDb = await this.categoriaReadModel.findCategoriasPrincipales();
            if (categoriasMongoDb && categoriasMongoDb.length > 0) {
                return categoriasMongoDb;
            }
        }
        catch (error) {
            console.error('Error al leer de MongoDB, fallback a Oracle:', error);
        }
        return this.categoriaRepository.findCategoriasPrincipales();
    }
    async findSubcategorias(categoriaId) {
        try {
            const subcategoriasMongoDb = await this.categoriaReadModel.findSubcategorias(categoriaId);
            if (subcategoriasMongoDb && subcategoriasMongoDb.length > 0) {
                return subcategoriasMongoDb;
            }
        }
        catch (error) {
            console.error('Error al leer de MongoDB, fallback a Oracle:', error);
        }
        return this.categoriaRepository.findSubcategorias(categoriaId);
    }
    async findWithJerarquia() {
        try {
            const jerarquiaMongoDb = await this.categoriaReadModel.findWithJerarquia();
            if (jerarquiaMongoDb && jerarquiaMongoDb.length > 0) {
                return jerarquiaMongoDb;
            }
        }
        catch (error) {
            console.error('Error al leer de MongoDB, fallback a Oracle:', error);
        }
        return this.categoriaRepository.findWithJerarquia();
    }
    async update(id, updateCategoriaDto) {
        const categoria = await this.findOne(id);
        if (updateCategoriaDto.categoriaPadreId &&
            updateCategoriaDto.categoriaPadreId === id) {
            throw new common_1.BadRequestException('Una categoría no puede ser su propia categoría padre');
        }
        if (updateCategoriaDto.categoriaPadreId) {
            const categoriaPadre = await this.categoriaRepository.findOne({
                where: { id: updateCategoriaDto.categoriaPadreId },
            });
            if (!categoriaPadre) {
                throw new common_1.NotFoundException(`No se encontró la categoría padre con ID ${updateCategoriaDto.categoriaPadreId}`);
            }
        }
        this.categoriaRepository.merge(categoria, updateCategoriaDto);
        const categoriaActualizada = await this.categoriaRepository.save(categoria);
        await this.eventBus.publish({
            name: 'categoria.updated',
            data: { id: categoriaActualizada.id },
            timestamp: new Date(),
            aggregateId: categoriaActualizada.id,
        });
        return categoriaActualizada;
    }
    async remove(id) {
        const categoria = await this.findOne(id);
        if (categoria.subcategorias && categoria.subcategorias.length > 0) {
            throw new common_1.BadRequestException('No se puede eliminar una categoría que tiene subcategorías');
        }
        await this.categoriaRepository.remove(categoria);
        await this.eventBus.publish({
            name: 'categoria.deleted',
            data: { id },
            timestamp: new Date(),
            aggregateId: id,
        });
    }
};
exports.CategoriaService = CategoriaService;
exports.CategoriaService = CategoriaService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [categoria_repository_1.CategoriaRepository,
        categoria_read_model_1.CategoriaReadModel,
        event_bus_service_1.EventBusService])
], CategoriaService);
//# sourceMappingURL=categoria.service.js.map