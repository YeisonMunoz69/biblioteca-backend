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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.LibroReadModel = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const libro_schema_1 = require("../schemas/libro.schema");
let LibroReadModel = class LibroReadModel {
    constructor(libroModel) {
        this.libroModel = libroModel;
    }
    async findAll() {
        return this.libroModel.find().exec();
    }
    async findOne(id) {
        return this.libroModel.findOne({ id }).exec();
    }
    async findByTitulo(titulo) {
        return this.libroModel
            .find({ $text: { $search: titulo } })
            .sort({ score: { $meta: 'textScore' } })
            .exec();
    }
    async findByISBN(isbn) {
        return this.libroModel.findOne({ isbn }).exec();
    }
    async findByIdioma(idioma) {
        return this.libroModel.find({ idioma: new RegExp(idioma, 'i') }).exec();
    }
    async findByAutor(autorId) {
        return this.libroModel.find({ 'autores.id': autorId }).exec();
    }
    async findByCategoria(categoriaId) {
        return this.libroModel.find({ 'categorias.id': categoriaId }).exec();
    }
    async findByEditorial(editorialId) {
        return this.libroModel.find({ editorialId }).exec();
    }
    async search(query) {
        return this.libroModel
            .find({ $text: { $search: query } })
            .sort({ score: { $meta: 'textScore' } })
            .limit(20)
            .exec();
    }
    async findLibrosConEjemplaresDisponibles() {
        return this.libroModel
            .find({ 'estadisticas.disponibles': { $gt: 0 } })
            .exec();
    }
    async findLibrosPopulares() {
        return this.libroModel
            .find()
            .sort({ 'estadisticas.vecesPrestado': -1 })
            .limit(10)
            .exec();
    }
    async findLibrosPorRangoDeFechas(anioInicio, anioFin) {
        return this.libroModel
            .find({
            anioPublicacion: { $gte: anioInicio, $lte: anioFin },
        })
            .exec();
    }
};
exports.LibroReadModel = LibroReadModel;
exports.LibroReadModel = LibroReadModel = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(libro_schema_1.LibroDocument.name)),
    __metadata("design:paramtypes", [mongoose_2.Model])
], LibroReadModel);
//# sourceMappingURL=libro.read-model.js.map