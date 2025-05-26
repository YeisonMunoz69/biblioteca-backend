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
exports.EjemplarReadModel = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const ejemplar_schema_1 = require("../schemas/ejemplar.schema");
let EjemplarReadModel = class EjemplarReadModel {
    constructor(ejemplarModel) {
        this.ejemplarModel = ejemplarModel;
    }
    async findAll() {
        return this.ejemplarModel.find().exec();
    }
    async findOne(id) {
        return this.ejemplarModel.findOne({ id }).exec();
    }
    async findByLibro(libroId) {
        return this.ejemplarModel.find({ libroId }).exec();
    }
    async findByEstado(estado) {
        return this.ejemplarModel.find({ estado }).exec();
    }
    async findByUbicacion(ubicacionId) {
        return this.ejemplarModel.find({ ubicacionId }).exec();
    }
    async findDisponiblesByLibro(libroId) {
        return this.ejemplarModel.find({ libroId, estado: 'disponible' }).exec();
    }
    async findWithRelaciones(id) {
        return this.ejemplarModel.findOne({ id }).exec();
    }
    async countByLibro(libroId) {
        const result = await this.ejemplarModel.aggregate([
            { $match: { libroId } },
            {
                $group: {
                    _id: '$estado',
                    count: { $sum: 1 },
                },
            },
        ]);
        const counts = {
            total: 0,
            disponibles: 0,
            prestados: 0,
            enReparacion: 0,
        };
        result.forEach((item) => {
            if (item._id === 'disponible')
                counts.disponibles = item.count;
            if (item._id === 'prestado')
                counts.prestados = item.count;
            if (item._id === 'en reparación')
                counts.enReparacion = item.count;
            counts.total += item.count;
        });
        return counts;
    }
    async findMasPrestados(limit = 10) {
        return this.ejemplarModel
            .find()
            .sort({ 'estadisticas.vecesPrestado': -1 })
            .limit(limit)
            .exec();
    }
    async search(query) {
        return this.ejemplarModel
            .find({ $text: { $search: query } })
            .sort({ score: { $meta: 'textScore' } })
            .limit(20)
            .exec();
    }
};
exports.EjemplarReadModel = EjemplarReadModel;
exports.EjemplarReadModel = EjemplarReadModel = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(ejemplar_schema_1.EjemplarDocument.name)),
    __metadata("design:paramtypes", [mongoose_2.Model])
], EjemplarReadModel);
//# sourceMappingURL=ejemplar.read-model.js.map