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
const mongoose_1 = require("@nestjs/mongoose");
const historial_prestamo_entity_1 = require("./entities/historial-prestamo.entity");
const historial_prestamo_controller_1 = require("./historial-prestamo.controller");
const historial_prestamo_service_1 = require("./historial-prestamo.service");
const historial_prestamo_repository_1 = require("./repositories/historial-prestamo.repository");
const historial_prestamo_schema_1 = require("./schemas/historial-prestamo.schema");
const historial_prestamo_read_model_1 = require("./read-models/historial-prestamo.read-model");
const historial_prestamo_sync_service_1 = require("./sync/historial-prestamo.sync.service");
const event_bus_module_1 = require("../../common/events/event-bus.module");
const prestamo_repository_1 = require("../prestamos/repositories/prestamo.repository");
const usuario_repository_1 = require("../usuarios/repositories/usuario.repository");
const ejemplar_repository_1 = require("../ejemplares/repositories/ejemplar.repository");
let HistorialPrestamoModule = class HistorialPrestamoModule {
};
exports.HistorialPrestamoModule = HistorialPrestamoModule;
exports.HistorialPrestamoModule = HistorialPrestamoModule = __decorate([
    (0, common_1.Module)({
        imports: [
            typeorm_1.TypeOrmModule.forFeature([historial_prestamo_entity_1.HistorialPrestamo]),
            mongoose_1.MongooseModule.forFeature([
                { name: historial_prestamo_schema_1.HistorialPrestamoDocument.name, schema: historial_prestamo_schema_1.HistorialPrestamoSchema },
            ]),
            event_bus_module_1.EventBusModule,
        ],
        controllers: [historial_prestamo_controller_1.HistorialPrestamoController],
        providers: [
            historial_prestamo_service_1.HistorialPrestamoService,
            historial_prestamo_repository_1.HistorialPrestamoRepository,
            historial_prestamo_read_model_1.HistorialPrestamoReadModel,
            historial_prestamo_sync_service_1.HistorialPrestamoSyncService,
            prestamo_repository_1.PrestamoRepository,
            usuario_repository_1.UsuarioRepository,
            ejemplar_repository_1.EjemplarRepository,
        ],
        exports: [
            historial_prestamo_service_1.HistorialPrestamoService,
            historial_prestamo_repository_1.HistorialPrestamoRepository,
            historial_prestamo_read_model_1.HistorialPrestamoReadModel,
            historial_prestamo_sync_service_1.HistorialPrestamoSyncService,
        ],
    })
], HistorialPrestamoModule);
//# sourceMappingURL=historial-prestamo.module.js.map