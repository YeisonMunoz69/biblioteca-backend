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
exports.AutorReadModel = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const autor_schema_1 = require("../schemas/autor.schema");
let AutorReadModel = class AutorReadModel {
    constructor(autorModel) {
        this.autorModel = autorModel;
    }
    async findAll() {
        return this.autorModel.find().exec();
    }
    async findOne(id) {
        return this.autorModel.findOne({ id }).exec();
    }
    async findByNombre(nombre, apellido) {
        return this.autorModel
            .find({
            $or: [
                { nombre: new RegExp(nombre, 'i') },
                { apellido: new RegExp(apellido, 'i') },
                { nombreCompleto: new RegExp(`${nombre} ${apellido}`, 'i') },
            ],
        })
            .exec();
    }
    async findByNacionalidad(nacionalidad) {
        return this.autorModel
            .find({
            nacionalidad: new RegExp(nacionalidad, 'i'),
        })
            .exec();
    }
    async search(query) {
        return this.autorModel
            .find({ $text: { $search: query } })
            .sort({ score: { $meta: 'textScore' } })
            .limit(20)
            .exec();
    }
    async findWithLibros() {
        return this.autorModel
            .find({ 'estadisticas.totalLibros': { $gt: 0 } })
            .exec();
    }
    async getTopAutores(limit = 5) {
        return this.autorModel
            .find()
            .sort({ 'estadisticas.totalLibros': -1 })
            .limit(limit)
            .exec();
    }
};
exports.AutorReadModel = AutorReadModel;
exports.AutorReadModel = AutorReadModel = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(autor_schema_1.AutorDocument.name)),
    __metadata("design:paramtypes", [mongoose_2.Model])
], AutorReadModel);
//# sourceMappingURL=autor.read-model.js.map