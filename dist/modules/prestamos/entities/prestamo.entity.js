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
exports.Prestamo = void 0;
const typeorm_1 = require("typeorm");
const usuario_entity_1 = require("../../usuarios/entities/usuario.entity");
const ejemplar_entity_1 = require("../../ejemplares/entities/ejemplar.entity");
const libro_entity_1 = require("../../libros/entities/libro.entity");
const historial_prestamo_entity_1 = require("../../historial-prestamos/entities/historial-prestamo.entity");
let Prestamo = class Prestamo {
};
exports.Prestamo = Prestamo;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)({ name: 'prestamo_id' }),
    __metadata("design:type", Number)
], Prestamo.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'usuario_id' }),
    __metadata("design:type", Number)
], Prestamo.prototype, "usuarioId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'ejemplar_id' }),
    __metadata("design:type", Number)
], Prestamo.prototype, "ejemplarId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'fecha_prestamo', type: 'date' }),
    __metadata("design:type", Date)
], Prestamo.prototype, "fechaPrestamo", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'fecha_devolucion_prevista', type: 'date' }),
    __metadata("design:type", Date)
], Prestamo.prototype, "fechaDevolucionPrevista", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'fecha_devolucion_real', type: 'date', nullable: true }),
    __metadata("design:type", Date)
], Prestamo.prototype, "fechaDevolucionReal", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'estado', length: 10 }),
    __metadata("design:type", String)
], Prestamo.prototype, "estado", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => libro_entity_1.Libro, (libro) => libro.editorial),
    __metadata("design:type", Array)
], Prestamo.prototype, "libros", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => historial_prestamo_entity_1.HistorialPrestamo, (historial) => historial.prestamo),
    __metadata("design:type", Array)
], Prestamo.prototype, "historiales", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => usuario_entity_1.Usuario),
    (0, typeorm_1.JoinColumn)({ name: 'usuario_id' }),
    __metadata("design:type", usuario_entity_1.Usuario)
], Prestamo.prototype, "usuario", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => ejemplar_entity_1.Ejemplar),
    (0, typeorm_1.JoinColumn)({ name: 'ejemplar_id' }),
    __metadata("design:type", ejemplar_entity_1.Ejemplar)
], Prestamo.prototype, "ejemplar", void 0);
exports.Prestamo = Prestamo = __decorate([
    (0, typeorm_1.Entity)({ name: 'Prestamos' })
], Prestamo);
//# sourceMappingURL=prestamo.entity.js.map