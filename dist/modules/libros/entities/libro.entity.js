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
    (0, typeorm_1.PrimaryGeneratedColumn)({ name: 'libro_id' }),
    __metadata("design:type", Number)
], Libro.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'titulo', length: 200 }),
    __metadata("design:type", String)
], Libro.prototype, "titulo", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'isbn', length: 20, nullable: true, unique: true }),
    __metadata("design:type", String)
], Libro.prototype, "isbn", void 0);
__decorate([
    (0, typeorm_1.Column)({
        name: 'anio_publicacion',
        type: 'number',
        precision: 4,
        scale: 0,
        nullable: true,
    }),
    __metadata("design:type", Number)
], Libro.prototype, "anioPublicacion", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'editorial_id', nullable: true }),
    __metadata("design:type", Number)
], Libro.prototype, "editorialId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'idioma', length: 30, nullable: true }),
    __metadata("design:type", String)
], Libro.prototype, "idioma", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'descripcion', type: 'clob', nullable: true }),
    __metadata("design:type", String)
], Libro.prototype, "descripcion", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => ejemplar_entity_1.Ejemplar, (ejemplar) => ejemplar.libro),
    __metadata("design:type", Array)
], Libro.prototype, "ejemplares", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => editorial_entity_1.Editorial),
    (0, typeorm_1.JoinColumn)({ name: 'editorial_id' }),
    __metadata("design:type", editorial_entity_1.Editorial)
], Libro.prototype, "editorial", void 0);
__decorate([
    (0, typeorm_1.ManyToMany)(() => autor_entity_1.Autor),
    (0, typeorm_1.JoinTable)({
        name: 'Libros_Autores',
        joinColumn: {
            name: 'libro_id',
            referencedColumnName: 'id',
        },
        inverseJoinColumn: {
            name: 'autor_id',
            referencedColumnName: 'id',
        },
    }),
    __metadata("design:type", Array)
], Libro.prototype, "autores", void 0);
__decorate([
    (0, typeorm_1.ManyToMany)(() => categoria_entity_1.Categoria),
    (0, typeorm_1.JoinTable)({
        name: 'Libros_Categorias',
        joinColumn: {
            name: 'libro_id',
            referencedColumnName: 'id',
        },
        inverseJoinColumn: {
            name: 'categoria_id',
            referencedColumnName: 'id',
        },
    }),
    __metadata("design:type", Array)
], Libro.prototype, "categorias", void 0);
exports.Libro = Libro = __decorate([
    (0, typeorm_1.Entity)({ name: 'Libros' })
], Libro);
//# sourceMappingURL=libro.entity.js.map