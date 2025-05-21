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
const usuario_entity_1 = require("../../usuarios/entities/usuario.entity");
const ejemplar_entity_1 = require("../../ejemplares/entities/ejemplar.entity");
let HistorialPrestamo = class HistorialPrestamo {
};
exports.HistorialPrestamo = HistorialPrestamo;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)({ name: 'historial_id' }),
    __metadata("design:type", Number)
], HistorialPrestamo.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'prestamo_id' }),
    __metadata("design:type", Number)
], HistorialPrestamo.prototype, "prestamoId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'usuario_id' }),
    __metadata("design:type", Number)
], HistorialPrestamo.prototype, "usuarioId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'ejemplar_id' }),
    __metadata("design:type", Number)
], HistorialPrestamo.prototype, "ejemplarId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'estado_anterior', length: 10 }),
    __metadata("design:type", String)
], HistorialPrestamo.prototype, "estadoAnterior", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'estado_nuevo', length: 10 }),
    __metadata("design:type", String)
], HistorialPrestamo.prototype, "estadoNuevo", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'fecha_cambio', type: 'date' }),
    __metadata("design:type", Date)
], HistorialPrestamo.prototype, "fechaCambio", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'usuario_db', length: 30 }),
    __metadata("design:type", String)
], HistorialPrestamo.prototype, "usuarioDb", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => prestamo_entity_1.Prestamo),
    (0, typeorm_1.JoinColumn)({ name: 'prestamo_id' }),
    __metadata("design:type", prestamo_entity_1.Prestamo)
], HistorialPrestamo.prototype, "prestamo", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => usuario_entity_1.Usuario),
    (0, typeorm_1.JoinColumn)({ name: 'usuario_id' }),
    __metadata("design:type", usuario_entity_1.Usuario)
], HistorialPrestamo.prototype, "usuario", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => ejemplar_entity_1.Ejemplar),
    (0, typeorm_1.JoinColumn)({ name: 'ejemplar_id' }),
    __metadata("design:type", ejemplar_entity_1.Ejemplar)
], HistorialPrestamo.prototype, "ejemplar", void 0);
exports.HistorialPrestamo = HistorialPrestamo = __decorate([
    (0, typeorm_1.Entity)({ name: 'Historial_Prestamos' })
], HistorialPrestamo);
//# sourceMappingURL=historial-prestamo.entity.js.map