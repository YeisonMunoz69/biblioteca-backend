"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const database_module_1 = require("./common/database/database.module");
const event_bus_module_1 = require("./common/events/event-bus.module");
const sync_module_1 = require("./common/sync/sync.module");
const usuario_module_1 = require("./modules/usuarios/usuario.module");
const editorial_module_1 = require("./modules/editoriales/editorial.module");
const autor_module_1 = require("./modules/autores/autor.module");
const libro_module_1 = require("./modules/libros/libro.module");
const categoria_module_1 = require("./modules/categorias/categoria.module");
const ubicacion_module_1 = require("./modules/ubicaciones/ubicacion.module");
const ejemplar_module_1 = require("./modules/ejemplares/ejemplar.module");
const prestamo_module_1 = require("./modules/prestamos/prestamo.module");
const historial_prestamo_module_1 = require("./modules/historial-prestamos/historial-prestamo.module");
const app_controller_1 = require("./app.controller");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({
                isGlobal: true,
            }),
            database_module_1.DatabaseModule,
            event_bus_module_1.EventBusModule,
            sync_module_1.SyncModule,
            usuario_module_1.UsuarioModule,
            editorial_module_1.EditorialModule,
            autor_module_1.AutorModule,
            libro_module_1.LibroModule,
            categoria_module_1.CategoriaModule,
            ubicacion_module_1.UbicacionModule,
            ejemplar_module_1.EjemplarModule,
            prestamo_module_1.PrestamoModule,
            historial_prestamo_module_1.HistorialPrestamoModule,
        ],
        controllers: [app_controller_1.AppController],
        providers: [],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map