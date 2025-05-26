"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UsuarioModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const mongoose_1 = require("@nestjs/mongoose");
const usuario_entity_1 = require("./entities/usuario.entity");
const usuario_controller_1 = require("./usuario.controller");
const usuario_service_1 = require("./usuario.service");
const usuario_repository_1 = require("./repositories/usuario.repository");
const usuario_schema_1 = require("./schemas/usuario.schema");
const usuario_read_model_1 = require("./read-models/usuario.read-model");
const usuario_sync_service_1 = require("./sync/usuario.sync.service");
const event_bus_module_1 = require("../../common/events/event-bus.module");
const prestamo_repository_1 = require("../prestamos/repositories/prestamo.repository");
let UsuarioModule = class UsuarioModule {
};
exports.UsuarioModule = UsuarioModule;
exports.UsuarioModule = UsuarioModule = __decorate([
    (0, common_1.Module)({
        imports: [
            typeorm_1.TypeOrmModule.forFeature([usuario_entity_1.Usuario]),
            mongoose_1.MongooseModule.forFeature([
                { name: usuario_schema_1.UsuarioDocument.name, schema: usuario_schema_1.UsuarioSchema },
            ]),
            event_bus_module_1.EventBusModule,
        ],
        controllers: [usuario_controller_1.UsuarioController],
        providers: [
            usuario_service_1.UsuarioService,
            usuario_repository_1.UsuarioRepository,
            usuario_read_model_1.UsuarioReadModel,
            usuario_sync_service_1.UsuarioSyncService,
            prestamo_repository_1.PrestamoRepository,
        ],
        exports: [
            usuario_service_1.UsuarioService,
            usuario_repository_1.UsuarioRepository,
            usuario_read_model_1.UsuarioReadModel,
            usuario_sync_service_1.UsuarioSyncService,
        ],
    })
], UsuarioModule);
//# sourceMappingURL=usuario.module.js.map