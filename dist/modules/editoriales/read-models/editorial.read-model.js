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
exports.EditorialReadModel = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const editorial_schema_1 = require("../schemas/editorial.schema");
let EditorialReadModel = class EditorialReadModel {
    constructor(editorialModel) {
        this.editorialModel = editorialModel;
    }
    async findAll() {
        return this.editorialModel.find().exec();
    }
    async findOne(id) {
        return this.editorialModel.findOne({ id }).exec();
    }
    async findByNombre(nombre) {
        return this.editorialModel
            .find({ $text: { $search: nombre } })
            .sort({ score: { $meta: 'textScore' } })
            .exec();
    }
    async findByPais(pais) {
        return this.editorialModel.find({ pais: new RegExp(pais, 'i') }).exec();
    }
    async findWithLibros() {
        return this.editorialModel
            .find({ 'estadisticas.totalLibros': { $gt: 0 } })
            .exec();
    }
    async getEditorialesPopulares(limit = 10) {
        return this.editorialModel
            .find()
            .sort({ 'estadisticas.totalLibros': -1 })
            .limit(limit)
            .exec();
    }
    async search(query) {
        return this.editorialModel
            .find({ $text: { $search: query } })
            .sort({ score: { $meta: 'textScore' } })
            .limit(20)
            .exec();
    }
};
exports.EditorialReadModel = EditorialReadModel;
exports.EditorialReadModel = EditorialReadModel = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(editorial_schema_1.EditorialDocument.name)),
    __metadata("design:paramtypes", [mongoose_2.Model])
], EditorialReadModel);
//# sourceMappingURL=editorial.read-model.js.map