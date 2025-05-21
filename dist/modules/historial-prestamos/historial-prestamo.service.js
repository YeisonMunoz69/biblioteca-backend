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
exports.HistorialPrestamoService = void 0;
const common_1 = require("@nestjs/common");
const historial_prestamo_repository_1 = require("./repositories/historial-prestamo.repository");
const typeorm_1 = require("typeorm");
let HistorialPrestamoService = class HistorialPrestamoService {
    constructor(historialRepository) {
        this.historialRepository = historialRepository;
    }
    async findAll() {
        return this.historialRepository.find({
            order: { fechaCambio: 'DESC' },
            relations: ['prestamo', 'usuario', 'ejemplar'],
        });
    }
    async findOne(id) {
        const historial = await this.historialRepository.findWithRelaciones(id);
        if (!historial) {
            throw new common_1.NotFoundException(`No se encontró un registro de historial con el ID ${id}`);
        }
        return historial;
    }
    async findByPrestamo(prestamoId) {
        return this.historialRepository.findByPrestamo(prestamoId);
    }
    async findByUsuario(usuarioId) {
        return this.historialRepository.findByUsuario(usuarioId);
    }
    async findByEjemplar(ejemplarId) {
        return this.historialRepository.findByEjemplar(ejemplarId);
    }
    async findWithFilters(filterDto) {
        const { prestamoId, usuarioId, ejemplarId, fechaDesde, fechaHasta } = filterDto;
        const where = {};
        if (prestamoId) {
            where.prestamoId = prestamoId;
        }
        if (usuarioId) {
            where.usuarioId = usuarioId;
        }
        if (ejemplarId) {
            where.ejemplarId = ejemplarId;
        }
        if (fechaDesde && fechaHasta) {
            where.fechaCambio = (0, typeorm_1.Between)(new Date(fechaDesde), new Date(fechaHasta));
        }
        else if (fechaDesde) {
            where.fechaCambio = (0, typeorm_1.Between)(new Date(fechaDesde), new Date());
        }
        return this.historialRepository.find({
            where,
            order: { fechaCambio: 'DESC' },
            relations: ['prestamo', 'usuario', 'ejemplar'],
        });
    }
};
exports.HistorialPrestamoService = HistorialPrestamoService;
exports.HistorialPrestamoService = HistorialPrestamoService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [historial_prestamo_repository_1.HistorialPrestamoRepository])
], HistorialPrestamoService);
//# sourceMappingURL=historial-prestamo.service.js.map