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
exports.EjemplarController = void 0;
const common_1 = require("@nestjs/common");
const ejemplar_service_1 = require("./ejemplar.service");
const create_ejemplar_dto_1 = require("./dto/create-ejemplar.dto");
const update_ejemplar_dto_1 = require("./dto/update-ejemplar.dto");
const ejemplar_read_model_1 = require("./read-models/ejemplar.read-model");
let EjemplarController = class EjemplarController {
    constructor(ejemplarService, ejemplarReadModel) {
        this.ejemplarService = ejemplarService;
        this.ejemplarReadModel = ejemplarReadModel;
    }
    async create(createEjemplarDto) {
        return this.ejemplarService.create(createEjemplarDto);
    }
    async findAll(libroId, estado) {
        if (libroId && estado === 'disponible') {
            return this.ejemplarService.findDisponiblesByLibro(libroId);
        }
        if (libroId) {
            return this.ejemplarService.findByLibro(libroId);
        }
        if (estado) {
            return this.ejemplarService.findByEstado(estado);
        }
        return this.ejemplarService.findAll();
    }
    async findByLibro(id) {
        return this.ejemplarService.findByLibro(id);
    }
    async search(query) {
        return this.ejemplarService.search(query);
    }
    async findMasPrestados(limit) {
        return this.ejemplarService.findMasPrestados(limit);
    }
    async countByLibro(libroId) {
        return this.ejemplarService.countByLibro(libroId);
    }
    async findOne(id) {
        return this.ejemplarService.findOne(id);
    }
    async update(id, updateEjemplarDto) {
        return this.ejemplarService.update(id, updateEjemplarDto);
    }
    async cambiarEstado(id, estado) {
        return this.ejemplarService.cambiarEstado(id, estado);
    }
    async remove(id) {
        return this.ejemplarService.remove(id);
    }
};
exports.EjemplarController = EjemplarController;
__decorate([
    (0, common_1.Post)(),
    (0, common_1.HttpCode)(common_1.HttpStatus.CREATED),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_ejemplar_dto_1.CreateEjemplarDto]),
    __metadata("design:returntype", Promise)
], EjemplarController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Query)('libroId')),
    __param(1, (0, common_1.Query)('estado')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, String]),
    __metadata("design:returntype", Promise)
], EjemplarController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)('libro/:id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], EjemplarController.prototype, "findByLibro", null);
__decorate([
    (0, common_1.Get)('search'),
    __param(0, (0, common_1.Query)('q')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], EjemplarController.prototype, "search", null);
__decorate([
    (0, common_1.Get)('mas-prestados'),
    __param(0, (0, common_1.Query)('limit', new common_1.DefaultValuePipe(10), common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], EjemplarController.prototype, "findMasPrestados", null);
__decorate([
    (0, common_1.Get)('libro/:libroId/count'),
    __param(0, (0, common_1.Param)('libroId', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], EjemplarController.prototype, "countByLibro", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], EjemplarController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, update_ejemplar_dto_1.UpdateEjemplarDto]),
    __metadata("design:returntype", Promise)
], EjemplarController.prototype, "update", null);
__decorate([
    (0, common_1.Patch)(':id/estado/:estado'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Param)('estado')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, String]),
    __metadata("design:returntype", Promise)
], EjemplarController.prototype, "cambiarEstado", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, common_1.HttpCode)(common_1.HttpStatus.NO_CONTENT),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], EjemplarController.prototype, "remove", null);
exports.EjemplarController = EjemplarController = __decorate([
    (0, common_1.Controller)('ejemplares'),
    __metadata("design:paramtypes", [ejemplar_service_1.EjemplarService,
        ejemplar_read_model_1.EjemplarReadModel])
], EjemplarController);
//# sourceMappingURL=ejemplar.controller.js.map