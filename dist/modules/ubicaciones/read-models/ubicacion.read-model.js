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
exports.UbicacionReadModel = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const ubicacion_schema_1 = require("../schemas/ubicacion.schema");
let UbicacionReadModel = class UbicacionReadModel {
    constructor(ubicacionModel) {
        this.ubicacionModel = ubicacionModel;
    }
    async findAll() {
        return this.ubicacionModel.find().exec();
    }
    async findOne(id) {
        return this.ubicacionModel.findOne({ id }).exec();
    }
    async findByEdificio(edificio) {
        return this.ubicacionModel
            .find({ edificio: new RegExp(edificio, 'i') })
            .exec();
    }
    async findByPiso(piso) {
        return this.ubicacionModel.find({ piso: new RegExp(piso, 'i') }).exec();
    }
    async findBySeccion(seccion) {
        return this.ubicacionModel
            .find({ seccion: new RegExp(seccion, 'i') })
            .exec();
    }
    async findByEstanteria(estanteria) {
        return this.ubicacionModel
            .find({ estanteria: new RegExp(estanteria, 'i') })
            .exec();
    }
    async search(query) {
        return this.ubicacionModel
            .find({ $text: { $search: query } })
            .sort({ score: { $meta: 'textScore' } })
            .limit(20)
            .exec();
    }
    async getUbicacionesConMasEjemplares(limit = 10) {
        return this.ubicacionModel
            .find()
            .sort({ 'estadisticas.totalEjemplares': -1 })
            .limit(limit)
            .exec();
    }
    async getUbicacionesConMasDisponibilidad() {
        return this.ubicacionModel
            .find({ 'estadisticas.ejemplaresDisponibles': { $gt: 0 } })
            .sort({ 'estadisticas.ejemplaresDisponibles': -1 })
            .limit(10)
            .exec();
    }
    async getEstadisticasPorEdificio() {
        return this.ubicacionModel
            .aggregate([
            {
                $group: {
                    _id: '$edificio',
                    totalEjemplares: { $sum: '$estadisticas.totalEjemplares' },
                    ejemplaresDisponibles: {
                        $sum: '$estadisticas.ejemplaresDisponibles',
                    },
                    ejemplaresPrestados: { $sum: '$estadisticas.ejemplaresPrestados' },
                    ejemplaresEnReparacion: {
                        $sum: '$estadisticas.ejemplaresEnReparacion',
                    },
                    count: { $sum: 1 },
                },
            },
            { $sort: { totalEjemplares: -1 } },
        ])
            .exec();
    }
};
exports.UbicacionReadModel = UbicacionReadModel;
exports.UbicacionReadModel = UbicacionReadModel = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(ubicacion_schema_1.UbicacionDocument.name)),
    __metadata("design:paramtypes", [mongoose_2.Model])
], UbicacionReadModel);
//# sourceMappingURL=ubicacion.read-model.js.map