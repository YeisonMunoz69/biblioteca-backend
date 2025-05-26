"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.EditorialModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const mongoose_1 = require("@nestjs/mongoose");
const editorial_entity_1 = require("./entities/editorial.entity");
const editorial_controller_1 = require("./editorial.controller");
const editorial_service_1 = require("./editorial.service");
const editorial_repository_1 = require("./repositories/editorial.repository");
const editorial_schema_1 = require("./schemas/editorial.schema");
const editorial_read_model_1 = require("./read-models/editorial.read-model");
const editorial_sync_service_1 = require("./sync/editorial.sync.service");
const event_bus_module_1 = require("../../common/events/event-bus.module");
let EditorialModule = class EditorialModule {
};
exports.EditorialModule = EditorialModule;
exports.EditorialModule = EditorialModule = __decorate([
    (0, common_1.Module)({
        imports: [
            typeorm_1.TypeOrmModule.forFeature([editorial_entity_1.Editorial]),
            mongoose_1.MongooseModule.forFeature([
                { name: editorial_schema_1.EditorialDocument.name, schema: editorial_schema_1.EditorialSchema },
            ]),
            event_bus_module_1.EventBusModule,
        ],
        controllers: [editorial_controller_1.EditorialController],
        providers: [
            editorial_service_1.EditorialService,
            editorial_repository_1.EditorialRepository,
            editorial_read_model_1.EditorialReadModel,
            editorial_sync_service_1.EditorialSyncService,
        ],
        exports: [
            editorial_service_1.EditorialService,
            editorial_repository_1.EditorialRepository,
            editorial_read_model_1.EditorialReadModel,
            editorial_sync_service_1.EditorialSyncService,
        ],
    })
], EditorialModule);
//# sourceMappingURL=editorial.module.js.map