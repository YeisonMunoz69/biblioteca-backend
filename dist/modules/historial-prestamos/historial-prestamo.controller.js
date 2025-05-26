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
exports.HistorialPrestamoController = void 0;
const common_1 = require("@nestjs/common");
const historial_prestamo_service_1 = require("./historial-prestamo.service");
const historial_prestamo_filter_dto_1 = require("./dto/historial-prestamo-filter.dto");
const historial_prestamo_read_model_1 = require("./read-models/historial-prestamo.read-model");
let HistorialPrestamoController = class HistorialPrestamoController {
    constructor(historialService, historialReadModel) {
        this.historialService = historialService;
        this.historialReadModel = historialReadModel;
    }
    async findAll(filterDto) {
        if (Object.keys(filterDto).length > 0) {
            return this.historialService.findWithFilters(filterDto);
        }
        return this.historialService.findAll();
    }
    async findOne(id) {
        return this.historialService.findOne(id);
    }
    async findByPrestamo(prestamoId) {
        return this.historialService.findByPrestamo(prestamoId);
    }
    async findByUsuario(usuarioId) {
        return this.historialService.findByUsuario(usuarioId);
    }
    async findByEjemplar(ejemplarId) {
        return this.historialService.findByEjemplar(ejemplarId);
    }
    async findByLibro(libroId) {
        return this.historialService.findByLibro(libroId);
    }
    async findByTipoTransaccion(tipo) {
        return this.historialService.findByTipoTransaccion(tipo);
    }
    async getEstadisticasCambiosEstado() {
        return this.historialService.getEstadisticasCambiosEstado();
    }
    async getEstadisticasPorMes(anio) {
        return this.historialService.getEstadisticasPorMes(anio);
    }
};
exports.HistorialPrestamoController = HistorialPrestamoController;
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [historial_prestamo_filter_dto_1.HistorialPrestamoFilterDto]),
    __metadata("design:returntype", Promise)
], HistorialPrestamoController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], HistorialPrestamoController.prototype, "findOne", null);
__decorate([
    (0, common_1.Get)('prestamo/:prestamoId'),
    __param(0, (0, common_1.Param)('prestamoId', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], HistorialPrestamoController.prototype, "findByPrestamo", null);
__decorate([
    (0, common_1.Get)('usuario/:usuarioId'),
    __param(0, (0, common_1.Param)('usuarioId', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], HistorialPrestamoController.prototype, "findByUsuario", null);
__decorate([
    (0, common_1.Get)('ejemplar/:ejemplarId'),
    __param(0, (0, common_1.Param)('ejemplarId', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], HistorialPrestamoController.prototype, "findByEjemplar", null);
__decorate([
    (0, common_1.Get)('libro/:libroId'),
    __param(0, (0, common_1.Param)('libroId', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], HistorialPrestamoController.prototype, "findByLibro", null);
__decorate([
    (0, common_1.Get)('tipo-transaccion/:tipo'),
    __param(0, (0, common_1.Param)('tipo')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], HistorialPrestamoController.prototype, "findByTipoTransaccion", null);
__decorate([
    (0, common_1.Get)('estadisticas/cambios-estado'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], HistorialPrestamoController.prototype, "getEstadisticasCambiosEstado", null);
__decorate([
    (0, common_1.Get)('estadisticas/por-mes/:anio'),
    __param(0, (0, common_1.Param)('anio', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], HistorialPrestamoController.prototype, "getEstadisticasPorMes", null);
exports.HistorialPrestamoController = HistorialPrestamoController = __decorate([
    (0, common_1.Controller)('historial-prestamos'),
    __metadata("design:paramtypes", [historial_prestamo_service_1.HistorialPrestamoService,
        historial_prestamo_read_model_1.HistorialPrestamoReadModel])
], HistorialPrestamoController);
//# sourceMappingURL=historial-prestamo.controller.js.map