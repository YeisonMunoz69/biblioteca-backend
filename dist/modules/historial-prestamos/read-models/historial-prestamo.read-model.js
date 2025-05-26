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
exports.HistorialPrestamoReadModel = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const historial_prestamo_schema_1 = require("../schemas/historial-prestamo.schema");
let HistorialPrestamoReadModel = class HistorialPrestamoReadModel {
    constructor(historialModel) {
        this.historialModel = historialModel;
    }
    async findAll() {
        return this.historialModel.find().sort({ fechaCambio: -1 }).exec();
    }
    async findOne(id) {
        return this.historialModel.findOne({ id }).exec();
    }
    async findByPrestamo(prestamoId) {
        return this.historialModel
            .find({ prestamoId })
            .sort({ fechaCambio: -1 })
            .exec();
    }
    async findByUsuario(usuarioId) {
        return this.historialModel
            .find({ usuarioId })
            .sort({ fechaCambio: -1 })
            .exec();
    }
    async findByEjemplar(ejemplarId) {
        return this.historialModel
            .find({ ejemplarId })
            .sort({ fechaCambio: -1 })
            .exec();
    }
    async findByLibro(libroId) {
        return this.historialModel
            .find({ 'ejemplar.libro.id': libroId })
            .sort({ fechaCambio: -1 })
            .exec();
    }
    async findWithFilters(filterDto) {
        const { prestamoId, usuarioId, ejemplarId, fechaDesde, fechaHasta } = filterDto;
        const query = {};
        if (prestamoId) {
            query.prestamoId = prestamoId;
        }
        if (usuarioId) {
            query.usuarioId = usuarioId;
        }
        if (ejemplarId) {
            query.ejemplarId = ejemplarId;
        }
        if (fechaDesde || fechaHasta) {
            query.fechaCambio = {};
            if (fechaDesde) {
                query.fechaCambio.$gte = new Date(fechaDesde);
            }
            if (fechaHasta) {
                query.fechaCambio.$lte = new Date(fechaHasta);
            }
        }
        return this.historialModel.find(query).sort({ fechaCambio: -1 }).exec();
    }
    async findByTipoTransaccion(tipo) {
        return this.historialModel
            .find({ tipoTransaccion: tipo })
            .sort({ fechaCambio: -1 })
            .exec();
    }
    async getEstadisticasCambiosEstado() {
        return this.historialModel
            .aggregate([
            {
                $group: {
                    _id: {
                        estadoAnterior: '$estadoAnterior',
                        estadoNuevo: '$estadoNuevo',
                    },
                    count: { $sum: 1 },
                },
            },
            { $sort: { count: -1 } },
        ])
            .exec();
    }
    async getEstadisticasPorMes(anio) {
        return this.historialModel
            .aggregate([
            {
                $match: {
                    fechaCambio: {
                        $gte: new Date(`${anio}-01-01`),
                        $lte: new Date(`${anio}-12-31`),
                    },
                },
            },
            {
                $group: {
                    _id: { $month: '$fechaCambio' },
                    count: { $sum: 1 },
                    prestamos: {
                        $sum: {
                            $cond: [{ $eq: ['$tipoTransaccion', 'prestamo'] }, 1, 0],
                        },
                    },
                    devoluciones: {
                        $sum: {
                            $cond: [{ $eq: ['$tipoTransaccion', 'devolucion'] }, 1, 0],
                        },
                    },
                },
            },
            { $sort: { _id: 1 } },
        ])
            .exec();
    }
};
exports.HistorialPrestamoReadModel = HistorialPrestamoReadModel;
exports.HistorialPrestamoReadModel = HistorialPrestamoReadModel = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(historial_prestamo_schema_1.HistorialPrestamoDocument.name)),
    __metadata("design:paramtypes", [mongoose_2.Model])
], HistorialPrestamoReadModel);
//# sourceMappingURL=historial-prestamo.read-model.js.map