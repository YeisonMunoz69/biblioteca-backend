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
exports.UbicacionSchema = exports.UbicacionDocument = void 0;
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
let UbicacionDocument = class UbicacionDocument extends mongoose_2.Document {
};
exports.UbicacionDocument = UbicacionDocument;
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", Number)
], UbicacionDocument.prototype, "id", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], UbicacionDocument.prototype, "edificio", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", String)
], UbicacionDocument.prototype, "piso", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", String)
], UbicacionDocument.prototype, "seccion", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", String)
], UbicacionDocument.prototype, "estanteria", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", String)
], UbicacionDocument.prototype, "descripcion", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: [Object] }),
    __metadata("design:type", Array)
], UbicacionDocument.prototype, "ejemplares", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", String)
], UbicacionDocument.prototype, "ubicacionCompleta", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Object }),
    __metadata("design:type", Object)
], UbicacionDocument.prototype, "estadisticas", void 0);
exports.UbicacionDocument = UbicacionDocument = __decorate([
    (0, mongoose_1.Schema)({
        collection: 'ubicaciones',
        timestamps: true,
    })
], UbicacionDocument);
exports.UbicacionSchema = mongoose_1.SchemaFactory.createForClass(UbicacionDocument);
exports.UbicacionSchema.index({
    edificio: 'text',
    seccion: 'text',
    estanteria: 'text',
    ubicacionCompleta: 'text',
});
exports.UbicacionSchema.index({ edificio: 1 });
exports.UbicacionSchema.index({ piso: 1 });
exports.UbicacionSchema.index({ seccion: 1 });
exports.UbicacionSchema.index({ estanteria: 1 });
//# sourceMappingURL=ubicacion.schema.js.map