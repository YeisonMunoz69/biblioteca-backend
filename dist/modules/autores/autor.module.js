"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AutorModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const mongoose_1 = require("@nestjs/mongoose");
const autor_entity_1 = require("./entities/autor.entity");
const autor_controller_1 = require("./autor.controller");
const autor_service_1 = require("./autor.service");
const autor_repository_1 = require("./repositories/autor.repository");
const autor_schema_1 = require("./schemas/autor.schema");
const autor_read_model_1 = require("./read-models/autor.read-model");
const autor_sync_service_1 = require("./sync/autor.sync.service");
const event_bus_module_1 = require("../../common/events/event-bus.module");
let AutorModule = class AutorModule {
};
exports.AutorModule = AutorModule;
exports.AutorModule = AutorModule = __decorate([
    (0, common_1.Module)({
        imports: [
            typeorm_1.TypeOrmModule.forFeature([autor_entity_1.Autor]),
            mongoose_1.MongooseModule.forFeature([
                { name: autor_schema_1.AutorDocument.name, schema: autor_schema_1.AutorSchema },
            ]),
            event_bus_module_1.EventBusModule,
        ],
        controllers: [autor_controller_1.AutorController],
        providers: [autor_service_1.AutorService, autor_repository_1.AutorRepository, autor_read_model_1.AutorReadModel, autor_sync_service_1.AutorSyncService],
        exports: [autor_service_1.AutorService, autor_repository_1.AutorRepository, autor_read_model_1.AutorReadModel, autor_sync_service_1.AutorSyncService],
    })
], AutorModule);
//# sourceMappingURL=autor.module.js.map