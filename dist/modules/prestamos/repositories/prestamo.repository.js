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
exports.PrestamoRepository = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("typeorm");
const prestamo_entity_1 = require("../entities/prestamo.entity");
let PrestamoRepository = class PrestamoRepository extends typeorm_1.Repository {
    constructor(dataSource) {
        super(prestamo_entity_1.Prestamo, dataSource.createEntityManager());
        this.dataSource = dataSource;
    }
    async findByUsuario(usuarioId) {
        return this.find({
            where: { usuarioId: usuarioId },
            relations: ['ejemplar', 'ejemplar.libro'],
        });
    }
    async findByEjemplar(ejemplarId) {
        return this.find({
            where: { ejemplarId: ejemplarId },
            relations: ['usuario'],
        });
    }
    async findByEstado(estado) {
        return this.find({
            where: { estado: estado },
        });
    }
    async findPrestamosActivos() {
        return this.find({
            where: { estado: 'activo' },
        });
    }
    async findPrestamosAtrasados() {
        return this.find({
            where: { estado: 'atrasado' },
        });
    }
    async findWithRelaciones(id) {
        return this.findOne({
            where: { id },
            relations: ['usuario', 'ejemplar', 'ejemplar.libro'],
        });
    }
    async contarPrestamosActivosPorUsuario(usuarioId) {
        return this.count({
            where: {
                usuarioId: usuarioId,
                estado: 'activo',
            },
        });
    }
    async findPrestamosActivosByUsuario(usuarioId) {
        return this.find({
            where: {
                usuarioId: usuarioId,
                estado: 'activo',
            },
            relations: ['ejemplar', 'ejemplar.libro'],
        });
    }
    async findPrestamosAtrasadosByUsuario(usuarioId) {
        return this.find({
            where: {
                usuarioId: usuarioId,
                estado: 'atrasado',
            },
            relations: ['ejemplar', 'ejemplar.libro'],
        });
    }
};
exports.PrestamoRepository = PrestamoRepository;
exports.PrestamoRepository = PrestamoRepository = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [typeorm_1.DataSource])
], PrestamoRepository);
//# sourceMappingURL=prestamo.repository.js.map