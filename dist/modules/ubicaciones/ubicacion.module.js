"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UbicacionModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const mongoose_1 = require("@nestjs/mongoose");
const ubicacion_entity_1 = require("./entities/ubicacion.entity");
const ubicacion_controller_1 = require("./ubicacion.controller");
const ubicacion_service_1 = require("./ubicacion.service");
const ubicacion_repository_1 = require("./repositories/ubicacion.repository");
const ubicacion_schema_1 = require("./schemas/ubicacion.schema");
const ubicacion_read_model_1 = require("./read-models/ubicacion.read-model");
const ubicacion_sync_service_1 = require("./sync/ubicacion.sync.service");
const event_bus_module_1 = require("../../common/events/event-bus.module");
const ejemplar_repository_1 = require("../ejemplares/repositories/ejemplar.repository");
let UbicacionModule = class UbicacionModule {
};
exports.UbicacionModule = UbicacionModule;
exports.UbicacionModule = UbicacionModule = __decorate([
    (0, common_1.Module)({
        imports: [
            typeorm_1.TypeOrmModule.forFeature([ubicacion_entity_1.Ubicacion]),
            mongoose_1.MongooseModule.forFeature([
                { name: ubicacion_schema_1.UbicacionDocument.name, schema: ubicacion_schema_1.UbicacionSchema },
            ]),
            event_bus_module_1.EventBusModule,
        ],
        controllers: [ubicacion_controller_1.UbicacionController],
        providers: [
            ubicacion_service_1.UbicacionService,
            ubicacion_repository_1.UbicacionRepository,
            ubicacion_read_model_1.UbicacionReadModel,
            ubicacion_sync_service_1.UbicacionSyncService,
            ejemplar_repository_1.EjemplarRepository,
        ],
        exports: [
            ubicacion_service_1.UbicacionService,
            ubicacion_repository_1.UbicacionRepository,
            ubicacion_read_model_1.UbicacionReadModel,
            ubicacion_sync_service_1.UbicacionSyncService,
        ],
    })
], UbicacionModule);
//# sourceMappingURL=ubicacion.module.js.map