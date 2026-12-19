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
exports.AutorController = void 0;
const common_1 = require("@nestjs/common");
const autor_service_1 = require("./autor.service");
const create_autor_dto_1 = require("./dto/create-autor.dto");
const update_autor_dto_1 = require("./dto/update-autor.dto");
const autor_read_model_1 = require("./read-models/autor.read-model");
let AutorController = class AutorController {
    constructor(autorService, autorReadModel) {
        this.autorService = autorService;
        this.autorReadModel = autorReadModel;
    }
    async create(createAutorDto) {
        console.log('Datos recibidos:', JSON.stringify(createAutorDto));
        try {
            return await this.autorService.create(createAutorDto);
        }
        catch (error) {
            console.error('Error al crear autor:', error);
            throw error;
        }
    }
    async findAll(nombre, apellido, nacionalidad) {
        if (nombre && apellido) {
            return this.autorService.findByNombre(nombre, apellido);
        }
        if (nacionalidad) {
            return this.autorService.findByNacionalidad(nacionalidad);
        }
        return this.autorService.findAll();
    }
    async findWithLibros() {
        return this.autorService.findWithLibros();
    }
    async search(query) {
        return this.autorReadModel.search(query);
    }
    async getTopAutores(limit) {
        return this.autorReadModel.getTopAutores(limit);
    }
    async findOne(id) {
        return this.autorService.findOne(id);
    }
    async update(id, updateAutorDto) {
        return this.autorService.update(id, updateAutorDto);
    }
    async remove(id) {
        return this.autorService.remove(id);
    }
};
exports.AutorController = AutorController;
__decorate([
    (0, common_1.Post)(),
    (0, common_1.HttpCode)(common_1.HttpStatus.CREATED),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_autor_dto_1.CreateAutorDto]),
    __metadata("design:returntype", Promise)
], AutorController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Query)('nombre')),
    __param(1, (0, common_1.Query)('apellido')),
    __param(2, (0, common_1.Query)('nacionalidad')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String]),
    __metadata("design:returntype", Promise)
], AutorController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)('con-libros'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], AutorController.prototype, "findWithLibros", null);
__decorate([
    (0, common_1.Get)('search'),
    __param(0, (0, common_1.Query)('q')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], AutorController.prototype, "search", null);
__decorate([
    (0, common_1.Get)('top'),
    __param(0, (0, common_1.Query)('limit', new common_1.DefaultValuePipe(5), common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], AutorController.prototype, "getTopAutores", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], AutorController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, update_autor_dto_1.UpdateAutorDto]),
    __metadata("design:returntype", Promise)
], AutorController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, common_1.HttpCode)(common_1.HttpStatus.NO_CONTENT),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], AutorController.prototype, "remove", null);
exports.AutorController = AutorController = __decorate([
    (0, common_1.Controller)('autores'),
    __metadata("design:paramtypes", [autor_service_1.AutorService,
        autor_read_model_1.AutorReadModel])
], AutorController);
//# sourceMappingURL=autor.controller.js.map