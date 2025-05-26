"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PrestamoModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const mongoose_1 = require("@nestjs/mongoose");
const prestamo_entity_1 = require("./entities/prestamo.entity");
const prestamo_controller_1 = require("./prestamo.controller");
const prestamo_service_1 = require("./prestamo.service");
const prestamo_repository_1 = require("./repositories/prestamo.repository");
const ejemplar_repository_1 = require("../ejemplares/repositories/ejemplar.repository");
const ejemplar_module_1 = require("../ejemplares/ejemplar.module");
const usuario_repository_1 = require("../usuarios/repositories/usuario.repository");
const event_bus_module_1 = require("../../common/events/event-bus.module");
const prestamo_schema_1 = require("./schemas/prestamo.schema");
const prestamo_read_model_1 = require("./read-models/prestamo.read-model");
const prestamo_sync_service_1 = require("./sync/prestamo.sync.service");
const historial_prestamo_repository_1 = require("../historial-prestamos/repositories/historial-prestamo.repository");
let PrestamoModule = class PrestamoModule {
};
exports.PrestamoModule = PrestamoModule;
exports.PrestamoModule = PrestamoModule = __decorate([
    (0, common_1.Module)({
        imports: [
            typeorm_1.TypeOrmModule.forFeature([prestamo_entity_1.Prestamo]),
            mongoose_1.MongooseModule.forFeature([
                { name: prestamo_schema_1.PrestamoDocument.name, schema: prestamo_schema_1.PrestamoSchema },
            ]),
            ejemplar_module_1.EjemplarModule,
            event_bus_module_1.EventBusModule,
        ],
        controllers: [prestamo_controller_1.PrestamoController],
        providers: [
            prestamo_service_1.PrestamoService,
            prestamo_repository_1.PrestamoRepository,
            ejemplar_repository_1.EjemplarRepository,
            usuario_repository_1.UsuarioRepository,
            prestamo_read_model_1.PrestamoReadModel,
            prestamo_sync_service_1.PrestamoSyncService,
            historial_prestamo_repository_1.HistorialPrestamoRepository,
        ],
        exports: [
            prestamo_service_1.PrestamoService,
            prestamo_repository_1.PrestamoRepository,
            prestamo_read_model_1.PrestamoReadModel,
            prestamo_sync_service_1.PrestamoSyncService,
        ],
    })
], PrestamoModule);
//# sourceMappingURL=prestamo.module.js.map