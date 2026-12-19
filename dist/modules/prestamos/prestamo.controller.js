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
exports.PrestamoController = void 0;
const common_1 = require("@nestjs/common");
const prestamo_service_1 = require("./prestamo.service");
const create_prestamo_dto_1 = require("./dto/create-prestamo.dto");
const update_prestamo_dto_1 = require("./dto/update-prestamo.dto");
const devolver_prestamo_dto_1 = require("./dto/devolver-prestamo.dto");
let PrestamoController = class PrestamoController {
    constructor(prestamoService) {
        this.prestamoService = prestamoService;
    }
    async create(createPrestamoDto) {
        return this.prestamoService.create(createPrestamoDto);
    }
    async findAll(usuarioId, ejemplarId, estado) {
        if (usuarioId) {
            return this.prestamoService.findByUsuario(usuarioId);
        }
        if (ejemplarId) {
            return this.prestamoService.findByEjemplar(ejemplarId);
        }
        if (estado === 'activo') {
            return this.prestamoService.findPrestamosActivos();
        }
        if (estado === 'atrasado') {
            return this.prestamoService.findPrestamosAtrasados();
        }
        return this.prestamoService.findAll();
    }
    async findPrestamosPorVencer(diasMargen) {
        return this.prestamoService.findPrestamosPorVencer(diasMargen);
    }
    async findPrestamosPorLibro(libroId) {
        return this.prestamoService.findPrestamosPorLibro(libroId);
    }
    async calcularEstadisticasPrestamos() {
        return this.prestamoService.calcularEstadisticasPrestamos();
    }
    async findOne(id) {
        return this.prestamoService.findOne(id);
    }
    async findByUsuario(id, estado) {
        if (estado === 'activo') {
            return this.prestamoService.findPrestamosActivosByUsuario(id);
        }
        if (estado === 'atrasado') {
            return this.prestamoService.findPrestamosAtrasadosByUsuario(id);
        }
        return this.prestamoService.findByUsuario(id);
    }
    async findByEjemplar(id) {
        return this.prestamoService.findByEjemplar(id);
    }
    async update(id, updatePrestamoDto) {
        return this.prestamoService.update(id, updatePrestamoDto);
    }
    async devolverPrestamo(id, devolverPrestamoDto) {
        return this.prestamoService.devolverPrestamo(id, devolverPrestamoDto);
    }
    async remove(id) {
        return this.prestamoService.remove(id);
    }
};
exports.PrestamoController = PrestamoController;
__decorate([
    (0, common_1.Post)(),
    (0, common_1.HttpCode)(common_1.HttpStatus.CREATED),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_prestamo_dto_1.CreatePrestamoDto]),
    __metadata("design:returntype", Promise)
], PrestamoController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Query)('usuarioId')),
    __param(1, (0, common_1.Query)('ejemplarId')),
    __param(2, (0, common_1.Query)('estado')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Number, String]),
    __metadata("design:returntype", Promise)
], PrestamoController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)('por-vencer'),
    __param(0, (0, common_1.Query)('diasMargen', new common_1.DefaultValuePipe(3), common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], PrestamoController.prototype, "findPrestamosPorVencer", null);
__decorate([
    (0, common_1.Get)('por-libro/:libroId'),
    __param(0, (0, common_1.Param)('libroId', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], PrestamoController.prototype, "findPrestamosPorLibro", null);
__decorate([
    (0, common_1.Get)('estadisticas'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], PrestamoController.prototype, "calcularEstadisticasPrestamos", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], PrestamoController.prototype, "findOne", null);
__decorate([
    (0, common_1.Get)('usuario/:id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Query)('estado')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, String]),
    __metadata("design:returntype", Promise)
], PrestamoController.prototype, "findByUsuario", null);
__decorate([
    (0, common_1.Get)('ejemplar/:id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], PrestamoController.prototype, "findByEjemplar", null);
__decorate([
    (0, common_1.Patch)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, update_prestamo_dto_1.UpdatePrestamoDto]),
    __metadata("design:returntype", Promise)
], PrestamoController.prototype, "update", null);
__decorate([
    (0, common_1.Patch)(':id/devolver'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, devolver_prestamo_dto_1.DevolverPrestamoDto]),
    __metadata("design:returntype", Promise)
], PrestamoController.prototype, "devolverPrestamo", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, common_1.HttpCode)(common_1.HttpStatus.NO_CONTENT),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], PrestamoController.prototype, "remove", null);
exports.PrestamoController = PrestamoController = __decorate([
    (0, common_1.Controller)('prestamos'),
    __metadata("design:paramtypes", [prestamo_service_1.PrestamoService])
], PrestamoController);
//# sourceMappingURL=prestamo.controller.js.map