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
exports.LibroSchema = exports.LibroDocument = void 0;
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
let LibroDocument = class LibroDocument extends mongoose_2.Document {
};
exports.LibroDocument = LibroDocument;
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", Number)
], LibroDocument.prototype, "id", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], LibroDocument.prototype, "titulo", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", String)
], LibroDocument.prototype, "isbn", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", Number)
], LibroDocument.prototype, "anioPublicacion", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", Number)
], LibroDocument.prototype, "editorialId", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", String)
], LibroDocument.prototype, "idioma", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", String)
], LibroDocument.prototype, "descripcion", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Object }),
    __metadata("design:type", Object)
], LibroDocument.prototype, "editorial", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: [Object] }),
    __metadata("design:type", Array)
], LibroDocument.prototype, "autores", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: [Object] }),
    __metadata("design:type", Array)
], LibroDocument.prototype, "categorias", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: [Object] }),
    __metadata("design:type", Array)
], LibroDocument.prototype, "ejemplares", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Object }),
    __metadata("design:type", Object)
], LibroDocument.prototype, "estadisticas", void 0);
exports.LibroDocument = LibroDocument = __decorate([
    (0, mongoose_1.Schema)({
        collection: 'libros',
        timestamps: true,
    })
], LibroDocument);
exports.LibroSchema = mongoose_1.SchemaFactory.createForClass(LibroDocument);
exports.LibroSchema.index({ titulo: 'text', descripcion: 'text' }, {
    weights: { titulo: 10, descripcion: 5 },
});
exports.LibroSchema.index({ isbn: 1 }, { unique: true, sparse: true });
exports.LibroSchema.index({ anioPublicacion: 1 });
exports.LibroSchema.index({ idioma: 1 });
exports.LibroSchema.index({ editorialId: 1 });
exports.LibroSchema.index({ 'autores.id': 1 });
exports.LibroSchema.index({ 'categorias.id': 1 });
//# sourceMappingURL=libro.schema.js.map