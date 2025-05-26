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
exports.UsuarioSchema = exports.UsuarioDocument = void 0;
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
let UsuarioDocument = class UsuarioDocument extends mongoose_2.Document {
};
exports.UsuarioDocument = UsuarioDocument;
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", Number)
], UsuarioDocument.prototype, "id", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], UsuarioDocument.prototype, "nombre", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], UsuarioDocument.prototype, "apellido", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", String)
], UsuarioDocument.prototype, "email", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", String)
], UsuarioDocument.prototype, "telefono", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], UsuarioDocument.prototype, "tipoUsuario", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", Date)
], UsuarioDocument.prototype, "fechaRegistro", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", String)
], UsuarioDocument.prototype, "nombreCompleto", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Object }),
    __metadata("design:type", Array)
], UsuarioDocument.prototype, "prestamosActivos", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Object }),
    __metadata("design:type", Array)
], UsuarioDocument.prototype, "historialPrestamos", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Object }),
    __metadata("design:type", Object)
], UsuarioDocument.prototype, "estadisticas", void 0);
exports.UsuarioDocument = UsuarioDocument = __decorate([
    (0, mongoose_1.Schema)({
        collection: 'usuarios',
        timestamps: true,
    })
], UsuarioDocument);
exports.UsuarioSchema = mongoose_1.SchemaFactory.createForClass(UsuarioDocument);
exports.UsuarioSchema.index({ email: 1 }, { unique: true });
exports.UsuarioSchema.index({ nombreCompleto: 'text' });
exports.UsuarioSchema.index({ tipoUsuario: 1 });
//# sourceMappingURL=usuario.schema.js.map