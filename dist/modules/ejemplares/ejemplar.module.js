"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.EjemplarModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const mongoose_1 = require("@nestjs/mongoose");
const ejemplar_entity_1 = require("./entities/ejemplar.entity");
const ejemplar_controller_1 = require("./ejemplar.controller");
const ejemplar_service_1 = require("./ejemplar.service");
const ejemplar_repository_1 = require("./repositories/ejemplar.repository");
const ejemplar_schema_1 = require("./schemas/ejemplar.schema");
const ejemplar_read_model_1 = require("./read-models/ejemplar.read-model");
const ejemplar_sync_service_1 = require("./sync/ejemplar.sync.service");
const event_bus_module_1 = require("../../common/events/event-bus.module");
const prestamo_repository_1 = require("../prestamos/repositories/prestamo.repository");
let EjemplarModule = class EjemplarModule {
};
exports.EjemplarModule = EjemplarModule;
exports.EjemplarModule = EjemplarModule = __decorate([
    (0, common_1.Module)({
        imports: [
            typeorm_1.TypeOrmModule.forFeature([ejemplar_entity_1.Ejemplar]),
            mongoose_1.MongooseModule.forFeature([
                { name: ejemplar_schema_1.EjemplarDocument.name, schema: ejemplar_schema_1.EjemplarSchema },
            ]),
            event_bus_module_1.EventBusModule,
        ],
        controllers: [ejemplar_controller_1.EjemplarController],
        providers: [
            ejemplar_service_1.EjemplarService,
            ejemplar_repository_1.EjemplarRepository,
            ejemplar_read_model_1.EjemplarReadModel,
            ejemplar_sync_service_1.EjemplarSyncService,
            prestamo_repository_1.PrestamoRepository,
        ],
        exports: [
            ejemplar_service_1.EjemplarService,
            ejemplar_repository_1.EjemplarRepository,
            ejemplar_read_model_1.EjemplarReadModel,
            ejemplar_sync_service_1.EjemplarSyncService,
        ],
    })
], EjemplarModule);
//# sourceMappingURL=ejemplar.module.js.map