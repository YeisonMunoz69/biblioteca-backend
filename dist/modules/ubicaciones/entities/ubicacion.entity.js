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
exports.Ubicacion = void 0;
const typeorm_1 = require("typeorm");
const ejemplar_entity_1 = require("../../ejemplares/entities/ejemplar.entity");
let Ubicacion = class Ubicacion {
};
exports.Ubicacion = Ubicacion;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)({ name: 'UBICACION_ID' }),
    __metadata("design:type", Number)
], Ubicacion.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'EDIFICIO', length: 50 }),
    __metadata("design:type", String)
], Ubicacion.prototype, "edificio", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'PISO', length: 20, nullable: true }),
    __metadata("design:type", String)
], Ubicacion.prototype, "piso", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'SECCION', length: 50, nullable: true }),
    __metadata("design:type", String)
], Ubicacion.prototype, "seccion", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'ESTANTERIA', length: 50, nullable: true }),
    __metadata("design:type", String)
], Ubicacion.prototype, "estanteria", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'DESCRIPCION', type: 'clob', nullable: true }),
    __metadata("design:type", String)
], Ubicacion.prototype, "descripcion", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => ejemplar_entity_1.Ejemplar, (ejemplar) => ejemplar.ubicacion),
    __metadata("design:type", Array)
], Ubicacion.prototype, "ejemplares", void 0);
exports.Ubicacion = Ubicacion = __decorate([
    (0, typeorm_1.Entity)({ name: 'UBICACIONES' })
], Ubicacion);
//# sourceMappingURL=ubicacion.entity.js.map