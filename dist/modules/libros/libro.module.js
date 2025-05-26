"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.LibroModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const mongoose_1 = require("@nestjs/mongoose");
const libro_entity_1 = require("./entities/libro.entity");
const libro_controller_1 = require("./libro.controller");
const libro_service_1 = require("./libro.service");
const libro_repository_1 = require("./repositories/libro.repository");
const libro_schema_1 = require("./schemas/libro.schema");
const libro_read_model_1 = require("./read-models/libro.read-model");
const libro_sync_service_1 = require("./sync/libro.sync.service");
const event_bus_module_1 = require("../../common/events/event-bus.module");
const ejemplar_repository_1 = require("../ejemplares/repositories/ejemplar.repository");
const prestamo_repository_1 = require("../prestamos/repositories/prestamo.repository");
let LibroModule = class LibroModule {
};
exports.LibroModule = LibroModule;
exports.LibroModule = LibroModule = __decorate([
    (0, common_1.Module)({
        imports: [
            typeorm_1.TypeOrmModule.forFeature([libro_entity_1.Libro]),
            mongoose_1.MongooseModule.forFeature([
                { name: libro_schema_1.LibroDocument.name, schema: libro_schema_1.LibroSchema },
            ]),
            event_bus_module_1.EventBusModule,
        ],
        controllers: [libro_controller_1.LibroController],
        providers: [
            libro_service_1.LibroService,
            libro_repository_1.LibroRepository,
            libro_read_model_1.LibroReadModel,
            libro_sync_service_1.LibroSyncService,
            ejemplar_repository_1.EjemplarRepository,
            prestamo_repository_1.PrestamoRepository,
        ],
        exports: [libro_service_1.LibroService, libro_repository_1.LibroRepository, libro_read_model_1.LibroReadModel, libro_sync_service_1.LibroSyncService],
    })
], LibroModule);
//# sourceMappingURL=libro.module.js.map