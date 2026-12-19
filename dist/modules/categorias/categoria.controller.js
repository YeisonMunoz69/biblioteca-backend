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
exports.CategoriaController = void 0;
const common_1 = require("@nestjs/common");
const categoria_service_1 = require("./categoria.service");
const create_categoria_dto_1 = require("./dto/create-categoria.dto");
const update_categoria_dto_1 = require("./dto/update-categoria.dto");
const categoria_read_model_1 = require("./read-models/categoria.read-model");
let CategoriaController = class CategoriaController {
    constructor(categoriaService, categoriaReadModel) {
        this.categoriaService = categoriaService;
        this.categoriaReadModel = categoriaReadModel;
    }
    async create(createCategoriaDto) {
        return this.categoriaService.create(createCategoriaDto);
    }
    async findAll(nombre) {
        return this.categoriaService.findAll();
    }
    async findCategoriasPrincipales() {
        return this.categoriaService.findCategoriasPrincipales();
    }
    async findWithJerarquia() {
        return this.categoriaService.findWithJerarquia();
    }
    async findSubcategorias(id) {
        return this.categoriaService.findSubcategorias(id);
    }
    async search(query) {
        return this.categoriaReadModel.search(query);
    }
    async findCategoriasPopulares(limit) {
        return this.categoriaReadModel.findCategoriasPopulares(limit);
    }
    async getRutaCompleta(id) {
        const ruta = await this.categoriaReadModel.getRutaCompleta(id);
        return { ruta };
    }
    async findOne(id) {
        return this.categoriaService.findOne(id);
    }
    async update(id, updateCategoriaDto) {
        return this.categoriaService.update(id, updateCategoriaDto);
    }
    async remove(id) {
        return this.categoriaService.remove(id);
    }
};
exports.CategoriaController = CategoriaController;
__decorate([
    (0, common_1.Post)(),
    (0, common_1.HttpCode)(common_1.HttpStatus.CREATED),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_categoria_dto_1.CreateCategoriaDto]),
    __metadata("design:returntype", Promise)
], CategoriaController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Query)('nombre')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], CategoriaController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)('principales'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], CategoriaController.prototype, "findCategoriasPrincipales", null);
__decorate([
    (0, common_1.Get)('jerarquia'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], CategoriaController.prototype, "findWithJerarquia", null);
__decorate([
    (0, common_1.Get)(':id/subcategorias'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], CategoriaController.prototype, "findSubcategorias", null);
__decorate([
    (0, common_1.Get)('search'),
    __param(0, (0, common_1.Query)('q')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], CategoriaController.prototype, "search", null);
__decorate([
    (0, common_1.Get)('populares'),
    __param(0, (0, common_1.Query)('limit', new common_1.DefaultValuePipe(10), common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], CategoriaController.prototype, "findCategoriasPopulares", null);
__decorate([
    (0, common_1.Get)(':id/ruta'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], CategoriaController.prototype, "getRutaCompleta", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], CategoriaController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, update_categoria_dto_1.UpdateCategoriaDto]),
    __metadata("design:returntype", Promise)
], CategoriaController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, common_1.HttpCode)(common_1.HttpStatus.NO_CONTENT),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], CategoriaController.prototype, "remove", null);
exports.CategoriaController = CategoriaController = __decorate([
    (0, common_1.Controller)('categorias'),
    __metadata("design:paramtypes", [categoria_service_1.CategoriaService,
        categoria_read_model_1.CategoriaReadModel])
], CategoriaController);
//# sourceMappingURL=categoria.controller.js.map