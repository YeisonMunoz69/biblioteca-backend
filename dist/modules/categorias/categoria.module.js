"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CategoriaModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const mongoose_1 = require("@nestjs/mongoose");
const categoria_entity_1 = require("./entities/categoria.entity");
const categoria_controller_1 = require("./categoria.controller");
const categoria_service_1 = require("./categoria.service");
const categoria_repository_1 = require("./repositories/categoria.repository");
const categoria_schema_1 = require("./schemas/categoria.schema");
const categoria_read_model_1 = require("./read-models/categoria.read-model");
const categoria_sync_service_1 = require("./sync/categoria.sync.service");
const event_bus_module_1 = require("../../common/events/event-bus.module");
let CategoriaModule = class CategoriaModule {
};
exports.CategoriaModule = CategoriaModule;
exports.CategoriaModule = CategoriaModule = __decorate([
    (0, common_1.Module)({
        imports: [
            typeorm_1.TypeOrmModule.forFeature([categoria_entity_1.Categoria]),
            mongoose_1.MongooseModule.forFeature([
                { name: categoria_schema_1.CategoriaDocument.name, schema: categoria_schema_1.CategoriaSchema },
            ]),
            event_bus_module_1.EventBusModule,
        ],
        controllers: [categoria_controller_1.CategoriaController],
        providers: [
            categoria_service_1.CategoriaService,
            categoria_repository_1.CategoriaRepository,
            categoria_read_model_1.CategoriaReadModel,
            categoria_sync_service_1.CategoriaSyncService,
        ],
        exports: [
            categoria_service_1.CategoriaService,
            categoria_repository_1.CategoriaRepository,
            categoria_read_model_1.CategoriaReadModel,
            categoria_sync_service_1.CategoriaSyncService,
        ],
    })
], CategoriaModule);
//# sourceMappingURL=categoria.module.js.map