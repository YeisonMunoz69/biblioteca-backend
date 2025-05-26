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
exports.PrestamoReadModel = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const prestamo_schema_1 = require("../schemas/prestamo.schema");
let PrestamoReadModel = class PrestamoReadModel {
    constructor(prestamoModel) {
        this.prestamoModel = prestamoModel;
    }
    async findAll() {
        return this.prestamoModel.find().exec();
    }
    async findOne(id) {
        return this.prestamoModel.findOne({ id }).exec();
    }
    async findByUsuario(usuarioId) {
        return this.prestamoModel
            .find({ usuarioId })
            .sort({ fechaPrestamo: -1 })
            .exec();
    }
    async findByEjemplar(ejemplarId) {
        return this.prestamoModel
            .find({ ejemplarId })
            .sort({ fechaPrestamo: -1 })
            .exec();
    }
    async findByEstado(estado) {
        return this.prestamoModel
            .find({ estado })
            .sort({ fechaPrestamo: -1 })
            .exec();
    }
    async findPrestamosActivos() {
        return this.prestamoModel
            .find({ estado: 'activo' })
            .sort({ fechaDevolucionPrevista: 1 })
            .exec();
    }
    async findPrestamosAtrasados() {
        return this.prestamoModel
            .find({ estado: 'atrasado' })
            .sort({ fechaDevolucionPrevista: 1 })
            .exec();
    }
    async findPrestamosActivosByUsuario(usuarioId) {
        return this.prestamoModel
            .find({ usuarioId, estado: 'activo' })
            .sort({ fechaDevolucionPrevista: 1 })
            .exec();
    }
    async findPrestamosAtrasadosByUsuario(usuarioId) {
        return this.prestamoModel
            .find({ usuarioId, estado: 'atrasado' })
            .sort({ fechaDevolucionPrevista: 1 })
            .exec();
    }
    async findPrestamosPorVencer(diasMargen) {
        const hoy = new Date();
        const fechaLimite = new Date();
        fechaLimite.setDate(hoy.getDate() + diasMargen);
        return this.prestamoModel
            .find({
            estado: 'activo',
            fechaDevolucionPrevista: {
                $gte: hoy,
                $lte: fechaLimite,
            },
        })
            .sort({ fechaDevolucionPrevista: 1 })
            .exec();
    }
    async findPrestamosPorLibro(libroId) {
        return this.prestamoModel
            .find({ 'ejemplar.libro.id': libroId })
            .sort({ fechaPrestamo: -1 })
            .exec();
    }
    async calcularEstadisticasPrestamos() {
        const hoy = new Date();
        const inicioHoy = new Date(hoy);
        inicioHoy.setHours(0, 0, 0, 0);
        const finHoy = new Date(hoy);
        finHoy.setHours(23, 59, 59, 999);
        const hace7Dias = new Date(hoy);
        hace7Dias.setDate(hoy.getDate() - 7);
        hace7Dias.setHours(0, 0, 0, 0);
        const hace30Dias = new Date(hoy);
        hace30Dias.setDate(hoy.getDate() - 30);
        hace30Dias.setHours(0, 0, 0, 0);
        const [totalPrestamos, prestamosActivos, prestamosAtrasados, prestamosDevueltos, prestamosHoy, prestamosUltimos7Dias, prestamosUltimos30Dias,] = await Promise.all([
            this.prestamoModel.countDocuments(),
            this.prestamoModel.countDocuments({ estado: 'activo' }),
            this.prestamoModel.countDocuments({ estado: 'atrasado' }),
            this.prestamoModel.countDocuments({ estado: 'devuelto' }),
            this.prestamoModel.countDocuments({
                fechaPrestamo: { $gte: inicioHoy, $lte: finHoy },
            }),
            this.prestamoModel.countDocuments({
                fechaPrestamo: { $gte: hace7Dias },
            }),
            this.prestamoModel.countDocuments({
                fechaPrestamo: { $gte: hace30Dias },
            }),
        ]);
        const librosMasPrestados = await this.prestamoModel.aggregate([
            {
                $group: {
                    _id: '$ejemplar.libro.id',
                    titulo: { $first: '$ejemplar.libro.titulo' },
                    isbn: { $first: '$ejemplar.libro.isbn' },
                    totalPrestamos: { $sum: 1 },
                },
            },
            { $sort: { totalPrestamos: -1 } },
            { $limit: 5 },
        ]);
        const usuariosConMasPrestamos = await this.prestamoModel.aggregate([
            { $match: { estado: { $in: ['activo', 'atrasado'] } } },
            {
                $group: {
                    _id: '$usuario.id',
                    nombre: { $first: '$usuario.nombre' },
                    apellido: { $first: '$usuario.apellido' },
                    email: { $first: '$usuario.email' },
                    totalPrestamos: { $sum: 1 },
                },
            },
            { $sort: { totalPrestamos: -1 } },
            { $limit: 5 },
        ]);
        return {
            totalPrestamos,
            prestamosActivos,
            prestamosAtrasados,
            prestamosDevueltos,
            prestamosHoy,
            prestamosUltimos7Dias,
            prestamosUltimos30Dias,
            librosMasPrestados,
            usuariosConMasPrestamos,
        };
    }
};
exports.PrestamoReadModel = PrestamoReadModel;
exports.PrestamoReadModel = PrestamoReadModel = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(prestamo_schema_1.PrestamoDocument.name)),
    __metadata("design:paramtypes", [mongoose_2.Model])
], PrestamoReadModel);
//# sourceMappingURL=prestamo.read-model.js.map