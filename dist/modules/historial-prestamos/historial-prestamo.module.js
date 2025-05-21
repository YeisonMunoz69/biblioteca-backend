"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.HistorialPrestamoModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const historial_prestamo_entity_1 = require("./entities/historial-prestamo.entity");
const historial_prestamo_controller_1 = require("./historial-prestamo.controller");
const historial_prestamo_service_1 = require("./historial-prestamo.service");
const historial_prestamo_repository_1 = require("./repositories/historial-prestamo.repository");
let HistorialPrestamoModule = class HistorialPrestamoModule {
};
exports.HistorialPrestamoModule = HistorialPrestamoModule;
exports.HistorialPrestamoModule = HistorialPrestamoModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([historial_prestamo_entity_1.HistorialPrestamo])],
        controllers: [historial_prestamo_controller_1.HistorialPrestamoController],
        providers: [historial_prestamo_service_1.HistorialPrestamoService, historial_prestamo_repository_1.HistorialPrestamoRepository],
        exports: [historial_prestamo_service_1.HistorialPrestamoService, historial_prestamo_repository_1.HistorialPrestamoRepository],
    })
], HistorialPrestamoModule);
//# sourceMappingURL=historial-prestamo.module.js.map