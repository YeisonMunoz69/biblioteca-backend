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
exports.LibroController = void 0;
const common_1 = require("@nestjs/common");
const libro_service_1 = require("./libro.service");
const create_libro_dto_1 = require("./dto/create-libro.dto");
const update_libro_dto_1 = require("./dto/update-libro.dto");
let LibroController = class LibroController {
    constructor(libroService) {
        this.libroService = libroService;
    }
    async create(createLibroDto) {
        return this.libroService.create(createLibroDto);
    }
    async findAll(titulo, idioma) {
        if (titulo) {
            return this.libroService.findByTitulo(titulo);
        }
        if (idioma) {
            return this.libroService.findByIdioma(idioma);
        }
        return this.libroService.findAll();
    }
    async search(query) {
        return this.libroService.searchLibros(query);
    }
    async findLibrosConEjemplaresDisponibles() {
        return this.libroService.findLibrosConEjemplaresDisponibles();
    }
    async findLibrosPopulares() {
        return this.libroService.findLibrosPopulares();
    }
    async findByISBN(isbn) {
        return this.libroService.findByISBN(isbn);
    }
    async findByAutor(autorId) {
        return this.libroService.findByAutor(autorId);
    }
    async findByCategoria(categoriaId) {
        return this.libroService.findByCategoria(categoriaId);
    }
    async findOne(id) {
        return this.libroService.findOne(id);
    }
    async update(id, updateLibroDto) {
        return this.libroService.update(id, updateLibroDto);
    }
    async remove(id) {
        return this.libroService.remove(id);
    }
};
exports.LibroController = LibroController;
__decorate([
    (0, common_1.Post)(),
    (0, common_1.HttpCode)(common_1.HttpStatus.CREATED),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_libro_dto_1.CreateLibroDto]),
    __metadata("design:returntype", Promise)
], LibroController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Query)('titulo')),
    __param(1, (0, common_1.Query)('idioma')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], LibroController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)('search'),
    __param(0, (0, common_1.Query)('q')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], LibroController.prototype, "search", null);
__decorate([
    (0, common_1.Get)('disponibles'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], LibroController.prototype, "findLibrosConEjemplaresDisponibles", null);
__decorate([
    (0, common_1.Get)('populares'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], LibroController.prototype, "findLibrosPopulares", null);
__decorate([
    (0, common_1.Get)('isbn/:isbn'),
    __param(0, (0, common_1.Param)('isbn')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], LibroController.prototype, "findByISBN", null);
__decorate([
    (0, common_1.Get)('autor/:autorId'),
    __param(0, (0, common_1.Param)('autorId', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], LibroController.prototype, "findByAutor", null);
__decorate([
    (0, common_1.Get)('categoria/:categoriaId'),
    __param(0, (0, common_1.Param)('categoriaId', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], LibroController.prototype, "findByCategoria", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], LibroController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, update_libro_dto_1.UpdateLibroDto]),
    __metadata("design:returntype", Promise)
], LibroController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, common_1.HttpCode)(common_1.HttpStatus.NO_CONTENT),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], LibroController.prototype, "remove", null);
exports.LibroController = LibroController = __decorate([
    (0, common_1.Controller)('libros'),
    __metadata("design:paramtypes", [libro_service_1.LibroService])
], LibroController);
//# sourceMappingURL=libro.controller.js.map