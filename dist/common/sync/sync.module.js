"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SyncModule = void 0;
const common_1 = require("@nestjs/common");
const init_sync_service_1 = require("./init-sync.service");
const usuario_module_1 = require("../../modules/usuarios/usuario.module");
const libro_module_1 = require("../../modules/libros/libro.module");
const prestamo_module_1 = require("../../modules/prestamos/prestamo.module");
const autor_module_1 = require("../../modules/autores/autor.module");
const categoria_module_1 = require("../../modules/categorias/categoria.module");
const editorial_module_1 = require("../../modules/editoriales/editorial.module");
const ejemplar_module_1 = require("../../modules/ejemplares/ejemplar.module");
const ubicacion_module_1 = require("../../modules/ubicaciones/ubicacion.module");
const historial_prestamo_module_1 = require("../../modules/historial-prestamos/historial-prestamo.module");
const common_module_1 = require("../common.module");
let SyncModule = class SyncModule {
};
exports.SyncModule = SyncModule;
exports.SyncModule = SyncModule = __decorate([
    (0, common_1.Module)({
        imports: [
            usuario_module_1.UsuarioModule,
            libro_module_1.LibroModule,
            prestamo_module_1.PrestamoModule,
            autor_module_1.AutorModule,
            categoria_module_1.CategoriaModule,
            editorial_module_1.EditorialModule,
            ejemplar_module_1.EjemplarModule,
            historial_prestamo_module_1.HistorialPrestamoModule,
            ubicacion_module_1.UbicacionModule,
            common_module_1.CommonModule,
        ],
        providers: [init_sync_service_1.InitSyncService],
        exports: [init_sync_service_1.InitSyncService],
    })
], SyncModule);
//# sourceMappingURL=sync.module.js.map