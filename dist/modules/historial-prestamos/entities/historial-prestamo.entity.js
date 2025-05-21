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
exports.HistorialPrestamo = void 0;
const typeorm_1 = require("typeorm");
const prestamo_entity_1 = require("../../prestamos/entities/prestamo.entity");
let HistorialPrestamo = class HistorialPrestamo {
};
exports.HistorialPrestamo = HistorialPrestamo;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)({ name: 'HISTORIAL_ID' }),
    __metadata("design:type", Number)
], HistorialPrestamo.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'PRESTAMO_ID' }),
    __metadata("design:type", Number)
], HistorialPrestamo.prototype, "prestamoId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'USUARIO_ID' }),
    __metadata("design:type", Number)
], HistorialPrestamo.prototype, "usuarioId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'EJEMPLAR_ID' }),
    __metadata("design:type", Number)
], HistorialPrestamo.prototype, "ejemplarId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'ESTADO_ANTERIOR', length: 10 }),
    __metadata("design:type", String)
], HistorialPrestamo.prototype, "estadoAnterior", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'ESTADO_NUEVO', length: 10 }),
    __metadata("design:type", String)
], HistorialPrestamo.prototype, "estadoNuevo", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'FECHA_CAMBIO', type: 'date' }),
    __metadata("design:type", Date)
], HistorialPrestamo.prototype, "fechaCambio", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'USUARIO_DB', length: 30 }),
    __metadata("design:type", String)
], HistorialPrestamo.prototype, "usuarioDb", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => prestamo_entity_1.Prestamo, (prestamo) => prestamo.historiales),
    (0, typeorm_1.JoinColumn)({ name: 'PRESTAMO_ID' }),
    __metadata("design:type", prestamo_entity_1.Prestamo)
], HistorialPrestamo.prototype, "prestamo", void 0);
exports.HistorialPrestamo = HistorialPrestamo = __decorate([
    (0, typeorm_1.Entity)({ name: 'HISTORIAL_PRESTAMOS' })
], HistorialPrestamo);
//# sourceMappingURL=historial-prestamo.entity.js.map