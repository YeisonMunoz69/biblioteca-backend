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
exports.PrestamoSchema = exports.PrestamoDocument = void 0;
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
let PrestamoDocument = class PrestamoDocument extends mongoose_2.Document {
};
exports.PrestamoDocument = PrestamoDocument;
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", Number)
], PrestamoDocument.prototype, "id", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", Number)
], PrestamoDocument.prototype, "usuarioId", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", Number)
], PrestamoDocument.prototype, "ejemplarId", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", Date)
], PrestamoDocument.prototype, "fechaPrestamo", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", Date)
], PrestamoDocument.prototype, "fechaDevolucionPrevista", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", Date)
], PrestamoDocument.prototype, "fechaDevolucionReal", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], PrestamoDocument.prototype, "estado", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Number }),
    __metadata("design:type", Number)
], PrestamoDocument.prototype, "diasRetraso", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Object }),
    __metadata("design:type", Object)
], PrestamoDocument.prototype, "usuario", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Object }),
    __metadata("design:type", Object)
], PrestamoDocument.prototype, "ejemplar", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Boolean, default: false }),
    __metadata("design:type", Boolean)
], PrestamoDocument.prototype, "notificacionEnviada", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", Date)
], PrestamoDocument.prototype, "ultimaNotificacion", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: [Object] }),
    __metadata("design:type", Array)
], PrestamoDocument.prototype, "historiales", void 0);
exports.PrestamoDocument = PrestamoDocument = __decorate([
    (0, mongoose_1.Schema)({
        collection: 'prestamos',
        timestamps: true,
    })
], PrestamoDocument);
exports.PrestamoSchema = mongoose_1.SchemaFactory.createForClass(PrestamoDocument);
exports.PrestamoSchema.index({ usuarioId: 1 });
exports.PrestamoSchema.index({ ejemplarId: 1 });
exports.PrestamoSchema.index({ estado: 1 });
exports.PrestamoSchema.index({ fechaPrestamo: 1 });
exports.PrestamoSchema.index({ fechaDevolucionPrevista: 1 });
exports.PrestamoSchema.index({ 'usuario.id': 1 });
exports.PrestamoSchema.index({ 'ejemplar.libro.id': 1 });
exports.PrestamoSchema.index({
    estado: 1,
    fechaDevolucionPrevista: 1,
}, {
    name: 'idx_prestamos_vencidos',
});
//# sourceMappingURL=prestamo.schema.js.map