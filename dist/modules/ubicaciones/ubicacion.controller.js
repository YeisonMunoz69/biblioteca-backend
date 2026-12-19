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
exports.UbicacionController = void 0;
const common_1 = require("@nestjs/common");
const ubicacion_service_1 = require("./ubicacion.service");
const create_ubicacion_dto_1 = require("./dto/create-ubicacion.dto");
const update_ubicacion_dto_1 = require("./dto/update-ubicacion.dto");
const ubicacion_read_model_1 = require("./read-models/ubicacion.read-model");
let UbicacionController = class UbicacionController {
    constructor(ubicacionService, ubicacionReadModel) {
        this.ubicacionService = ubicacionService;
        this.ubicacionReadModel = ubicacionReadModel;
    }
    async create(createUbicacionDto) {
        return this.ubicacionService.create(createUbicacionDto);
    }
    async findAll(edificio, piso, seccion) {
        if (edificio) {
            return this.ubicacionService.findByEdificio(edificio);
        }
        if (piso) {
            return this.ubicacionService.findByPiso(piso);
        }
        if (seccion) {
            return this.ubicacionService.findBySeccion(seccion);
        }
        return this.ubicacionService.findAll();
    }
    async search(query) {
        return this.ubicacionService.search(query);
    }
    async getUbicacionesConMasEjemplares(limit) {
        return this.ubicacionService.getUbicacionesConMasEjemplares(limit);
    }
    async getUbicacionesConMasDisponibilidad() {
        return this.ubicacionService.getUbicacionesConMasDisponibilidad();
    }
    async getEstadisticasPorEdificio() {
        return this.ubicacionService.getEstadisticasPorEdificio();
    }
    async findOne(id) {
        return this.ubicacionService.findOne(id);
    }
    async update(id, updateUbicacionDto) {
        return this.ubicacionService.update(id, updateUbicacionDto);
    }
    async remove(id) {
        return this.ubicacionService.remove(id);
    }
};
exports.UbicacionController = UbicacionController;
__decorate([
    (0, common_1.Post)(),
    (0, common_1.HttpCode)(common_1.HttpStatus.CREATED),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_ubicacion_dto_1.CreateUbicacionDto]),
    __metadata("design:returntype", Promise)
], UbicacionController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Query)('edificio')),
    __param(1, (0, common_1.Query)('piso')),
    __param(2, (0, common_1.Query)('seccion')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String]),
    __metadata("design:returntype", Promise)
], UbicacionController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)('search'),
    __param(0, (0, common_1.Query)('q')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], UbicacionController.prototype, "search", null);
__decorate([
    (0, common_1.Get)('mas-ejemplares'),
    __param(0, (0, common_1.Query)('limit', new common_1.DefaultValuePipe(10), common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], UbicacionController.prototype, "getUbicacionesConMasEjemplares", null);
__decorate([
    (0, common_1.Get)('mas-disponibilidad'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], UbicacionController.prototype, "getUbicacionesConMasDisponibilidad", null);
__decorate([
    (0, common_1.Get)('estadisticas-por-edificio'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], UbicacionController.prototype, "getEstadisticasPorEdificio", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], UbicacionController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, update_ubicacion_dto_1.UpdateUbicacionDto]),
    __metadata("design:returntype", Promise)
], UbicacionController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, common_1.HttpCode)(common_1.HttpStatus.NO_CONTENT),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], UbicacionController.prototype, "remove", null);
exports.UbicacionController = UbicacionController = __decorate([
    (0, common_1.Controller)('ubicaciones'),
    __metadata("design:paramtypes", [ubicacion_service_1.UbicacionService,
        ubicacion_read_model_1.UbicacionReadModel])
], UbicacionController);
//# sourceMappingURL=ubicacion.controller.js.map