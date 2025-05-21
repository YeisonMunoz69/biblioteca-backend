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
exports.Autor = void 0;
const typeorm_1 = require("typeorm");
const libro_entity_1 = require("../../libros/entities/libro.entity");
let Autor = class Autor {
};
exports.Autor = Autor;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)({ name: 'AUTOR_ID' }),
    __metadata("design:type", Number)
], Autor.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'NOMBRE', length: 50 }),
    __metadata("design:type", String)
], Autor.prototype, "nombre", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'APELLIDO', length: 50 }),
    __metadata("design:type", String)
], Autor.prototype, "apellido", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'NACIONALIDAD', length: 50, nullable: true }),
    __metadata("design:type", String)
], Autor.prototype, "nacionalidad", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'FECHA_NACIMIENTO', type: 'date', nullable: true }),
    __metadata("design:type", Date)
], Autor.prototype, "fechaNacimiento", void 0);
__decorate([
    (0, typeorm_1.ManyToMany)(() => libro_entity_1.Libro, (libro) => libro.autores),
    __metadata("design:type", Array)
], Autor.prototype, "libros", void 0);
exports.Autor = Autor = __decorate([
    (0, typeorm_1.Entity)({ name: 'AUTORES' })
], Autor);
//# sourceMappingURL=autor.entity.js.map