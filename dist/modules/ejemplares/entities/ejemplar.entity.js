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
exports.Ejemplar = void 0;
const typeorm_1 = require("typeorm");
const libro_entity_1 = require("../../libros/entities/libro.entity");
const ubicacion_entity_1 = require("../../ubicaciones/entities/ubicacion.entity");
let Ejemplar = class Ejemplar {
};
exports.Ejemplar = Ejemplar;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)({ name: 'EJEMPLAR_ID' }),
    __metadata("design:type", Number)
], Ejemplar.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'LIBRO_ID' }),
    __metadata("design:type", Number)
], Ejemplar.prototype, "libroId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'ESTADO', length: 15 }),
    __metadata("design:type", String)
], Ejemplar.prototype, "estado", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'UBICACION_ID', nullable: true }),
    __metadata("design:type", Number)
], Ejemplar.prototype, "ubicacionId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'FECHA_ADQUISICION', type: 'date', nullable: true }),
    __metadata("design:type", Date)
], Ejemplar.prototype, "fechaAdquisicion", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => libro_entity_1.Libro),
    (0, typeorm_1.JoinColumn)({ name: 'LIBRO_ID' }),
    __metadata("design:type", libro_entity_1.Libro)
], Ejemplar.prototype, "libro", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => ubicacion_entity_1.Ubicacion),
    (0, typeorm_1.JoinColumn)({ name: 'UBICACION_ID' }),
    __metadata("design:type", ubicacion_entity_1.Ubicacion)
], Ejemplar.prototype, "ubicacion", void 0);
exports.Ejemplar = Ejemplar = __decorate([
    (0, typeorm_1.Entity)({ name: 'EJEMPLARES' })
], Ejemplar);
//# sourceMappingURL=ejemplar.entity.js.map