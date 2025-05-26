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
exports.HistorialPrestamoSchema = exports.HistorialPrestamoDocument = void 0;
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
let HistorialPrestamoDocument = class HistorialPrestamoDocument extends mongoose_2.Document {
};
exports.HistorialPrestamoDocument = HistorialPrestamoDocument;
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", Number)
], HistorialPrestamoDocument.prototype, "id", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", Number)
], HistorialPrestamoDocument.prototype, "prestamoId", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", Number)
], HistorialPrestamoDocument.prototype, "usuarioId", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", Number)
], HistorialPrestamoDocument.prototype, "ejemplarId", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], HistorialPrestamoDocument.prototype, "estadoAnterior", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], HistorialPrestamoDocument.prototype, "estadoNuevo", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", Date)
], HistorialPrestamoDocument.prototype, "fechaCambio", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", String)
], HistorialPrestamoDocument.prototype, "usuarioDb", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Object }),
    __metadata("design:type", Object)
], HistorialPrestamoDocument.prototype, "prestamo", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Object }),
    __metadata("design:type", Object)
], HistorialPrestamoDocument.prototype, "usuario", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Object }),
    __metadata("design:type", Object)
], HistorialPrestamoDocument.prototype, "ejemplar", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", String)
], HistorialPrestamoDocument.prototype, "tipoTransaccion", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Object }),
    __metadata("design:type", Object)
], HistorialPrestamoDocument.prototype, "metadatos", void 0);
exports.HistorialPrestamoDocument = HistorialPrestamoDocument = __decorate([
    (0, mongoose_1.Schema)({
        collection: 'historial_prestamos',
        timestamps: true,
    })
], HistorialPrestamoDocument);
exports.HistorialPrestamoSchema = mongoose_1.SchemaFactory.createForClass(HistorialPrestamoDocument);
exports.HistorialPrestamoSchema.index({ prestamoId: 1 });
exports.HistorialPrestamoSchema.index({ usuarioId: 1 });
exports.HistorialPrestamoSchema.index({ ejemplarId: 1 });
exports.HistorialPrestamoSchema.index({ fechaCambio: -1 });
exports.HistorialPrestamoSchema.index({ 'ejemplar.libro.id': 1 });
exports.HistorialPrestamoSchema.index({ tipoTransaccion: 1 });
//# sourceMappingURL=historial-prestamo.schema.js.map