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
exports.Libro = void 0;
const typeorm_1 = require("typeorm");
const editorial_entity_1 = require("../../editoriales/entities/editorial.entity");
const autor_entity_1 = require("../../autores/entities/autor.entity");
const categoria_entity_1 = require("../../categorias/entities/categoria.entity");
const ejemplar_entity_1 = require("../../ejemplares/entities/ejemplar.entity");
let Libro = class Libro {
};
exports.Libro = Libro;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)({ name: 'LIBRO_ID' }),
    __metadata("design:type", Number)
], Libro.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'TITULO', length: 200 }),
    __metadata("design:type", String)
], Libro.prototype, "titulo", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'ISBN', length: 20, nullable: true, unique: true }),
    __metadata("design:type", String)
], Libro.prototype, "isbn", void 0);
__decorate([
    (0, typeorm_1.Column)({
        name: 'ANIO_PUBLICACION',
        type: 'number',
        precision: 4,
        scale: 0,
        nullable: true,
    }),
    __metadata("design:type", Number)
], Libro.prototype, "anioPublicacion", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'EDITORIAL_ID', nullable: true }),
    __metadata("design:type", Number)
], Libro.prototype, "editorialId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'IDIOMA', length: 30, nullable: true }),
    __metadata("design:type", String)
], Libro.prototype, "idioma", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'DESCRIPCION', type: 'clob', nullable: true }),
    __metadata("design:type", String)
], Libro.prototype, "descripcion", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => ejemplar_entity_1.Ejemplar, (ejemplar) => ejemplar.libro),
    __metadata("design:type", Array)
], Libro.prototype, "ejemplares", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => editorial_entity_1.Editorial),
    (0, typeorm_1.JoinColumn)({ name: 'EDITORIAL_ID' }),
    __metadata("design:type", editorial_entity_1.Editorial)
], Libro.prototype, "editorial", void 0);
__decorate([
    (0, typeorm_1.ManyToMany)(() => autor_entity_1.Autor, (autor) => autor.libros),
    (0, typeorm_1.JoinTable)({
        name: 'LIBROS_AUTORES',
        joinColumn: {
            name: 'LIBRO_ID',
            referencedColumnName: 'id',
        },
        inverseJoinColumn: {
            name: 'AUTOR_ID',
            referencedColumnName: 'id',
        },
    }),
    __metadata("design:type", Array)
], Libro.prototype, "autores", void 0);
__decorate([
    (0, typeorm_1.ManyToMany)(() => categoria_entity_1.Categoria, (categoria) => categoria.libros),
    (0, typeorm_1.JoinTable)({
        name: 'LIBROS_CATEGORIAS',
        joinColumn: {
            name: 'LIBRO_ID',
            referencedColumnName: 'id',
        },
        inverseJoinColumn: {
            name: 'CATEGORIA_ID',
            referencedColumnName: 'id',
        },
    }),
    __metadata("design:type", Array)
], Libro.prototype, "categorias", void 0);
exports.Libro = Libro = __decorate([
    (0, typeorm_1.Entity)({ name: 'LIBROS' })
], Libro);
//# sourceMappingURL=libro.entity.js.map