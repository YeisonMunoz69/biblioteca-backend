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
exports.EjemplarSchema = exports.EjemplarDocument = void 0;
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
let EjemplarDocument = class EjemplarDocument extends mongoose_2.Document {
};
exports.EjemplarDocument = EjemplarDocument;
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", Number)
], EjemplarDocument.prototype, "id", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", Number)
], EjemplarDocument.prototype, "libroId", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], EjemplarDocument.prototype, "estado", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", Number)
], EjemplarDocument.prototype, "ubicacionId", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", Date)
], EjemplarDocument.prototype, "fechaAdquisicion", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Object }),
    __metadata("design:type", Object)
], EjemplarDocument.prototype, "libro", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Object }),
    __metadata("design:type", Object)
], EjemplarDocument.prototype, "ubicacion", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Object }),
    __metadata("design:type", Object)
], EjemplarDocument.prototype, "prestamoActual", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: [Object] }),
    __metadata("design:type", Array)
], EjemplarDocument.prototype, "historialPrestamos", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Object }),
    __metadata("design:type", Object)
], EjemplarDocument.prototype, "estadisticas", void 0);
exports.EjemplarDocument = EjemplarDocument = __decorate([
    (0, mongoose_1.Schema)({
        collection: 'ejemplares',
        timestamps: true,
    })
], EjemplarDocument);
exports.EjemplarSchema = mongoose_1.SchemaFactory.createForClass(EjemplarDocument);
exports.EjemplarSchema.index({ libroId: 1 });
exports.EjemplarSchema.index({ estado: 1 });
exports.EjemplarSchema.index({ ubicacionId: 1 });
exports.EjemplarSchema.index({ 'libro.titulo': 'text' });
//# sourceMappingURL=ejemplar.schema.js.map