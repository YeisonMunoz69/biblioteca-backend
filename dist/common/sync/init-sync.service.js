"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var InitSyncService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.InitSyncService = void 0;
const common_1 = require("@nestjs/common");
const usuario_sync_service_1 = require("../../modules/usuarios/sync/usuario.sync.service");
const libro_sync_service_1 = require("../../modules/libros/sync/libro.sync.service");
const prestamo_sync_service_1 = require("../../modules/prestamos/sync/prestamo.sync.service");
const autor_sync_service_1 = require("../../modules/autores/sync/autor.sync.service");
const categoria_sync_service_1 = require("../../modules/categorias/sync/categoria.sync.service");
const editorial_sync_service_1 = require("../../modules/editoriales/sync/editorial.sync.service");
const ejemplar_sync_service_1 = require("../../modules/ejemplares/sync/ejemplar.sync.service");
const ubicacion_sync_service_1 = require("../../modules/ubicaciones/sync/ubicacion.sync.service");
const historial_prestamo_sync_service_1 = require("../../modules/historial-prestamos/sync/historial-prestamo.sync.service");
const sync_logger_service_1 = require("../services/sync-logger.service");
let InitSyncService = InitSyncService_1 = class InitSyncService {
    constructor(syncLogger, usuarioSyncService, libroSyncService, prestamoSyncService, autorSyncService, categoriaSyncService, editorialSyncService, ejemplarSyncService, ubicacionSyncService, historialPrestamoSyncService) {
        this.syncLogger = syncLogger;
        this.usuarioSyncService = usuarioSyncService;
        this.libroSyncService = libroSyncService;
        this.prestamoSyncService = prestamoSyncService;
        this.autorSyncService = autorSyncService;
        this.categoriaSyncService = categoriaSyncService;
        this.editorialSyncService = editorialSyncService;
        this.ejemplarSyncService = ejemplarSyncService;
        this.ubicacionSyncService = ubicacionSyncService;
        this.historialPrestamoSyncService = historialPrestamoSyncService;
        this.logger = new common_1.Logger(InitSyncService_1.name);
    }
    async onModuleInit() {
        setTimeout(async () => {
            this.logger.log('Iniciando sincronización inicial de datos...');
            try {
                this.logger.log('Verificando conexión a MongoDB...');
                await this.syncWithErrorHandling('usuarios', () => this.usuarioSyncService.syncAll());
                await this.syncWithErrorHandling('libros', () => this.libroSyncService.syncAll());
                await this.syncWithErrorHandling('prestamos', () => this.prestamoSyncService.syncAll());
                await this.syncWithErrorHandling('autores', () => this.autorSyncService.syncAll());
                await this.syncWithErrorHandling('categorias', () => this.categoriaSyncService.syncAll());
                await this.syncWithErrorHandling('editoriales', () => this.editorialSyncService.syncAll());
                await this.syncWithErrorHandling('ejemplares', () => this.ejemplarSyncService.syncAll());
                await this.syncWithErrorHandling('ubicaciones', () => this.ubicacionSyncService.syncAll());
                await this.syncWithErrorHandling('historial-prestamos', () => this.historialPrestamoSyncService.syncAll());
                this.logger.log('Sincronización inicial completa.');
            }
            catch (error) {
                this.logger.error('Error crítico durante la sincronización inicial:', error);
            }
        }, 10000);
    }
    async syncWithErrorHandling(entity, syncFn) {
        try {
            this.logger.log(`Iniciando sincronización de ${entity}...`);
            await syncFn();
            this.logger.log(`Sincronización de ${entity} completada.`);
        }
        catch (error) {
            this.logger.error(`Error en sincronización de ${entity}:`, error);
            this.syncLogger.logSyncError(entity, 'all', error);
        }
        finally {
            this.logger.log(`Finalizada sincronización de ${entity}.`);
        }
    }
};
exports.InitSyncService = InitSyncService;
exports.InitSyncService = InitSyncService = InitSyncService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [sync_logger_service_1.SyncLoggerService,
        usuario_sync_service_1.UsuarioSyncService,
        libro_sync_service_1.LibroSyncService,
        prestamo_sync_service_1.PrestamoSyncService,
        autor_sync_service_1.AutorSyncService,
        categoria_sync_service_1.CategoriaSyncService,
        editorial_sync_service_1.EditorialSyncService,
        ejemplar_sync_service_1.EjemplarSyncService,
        ubicacion_sync_service_1.UbicacionSyncService,
        historial_prestamo_sync_service_1.HistorialPrestamoSyncService])
], InitSyncService);
//# sourceMappingURL=init-sync.service.js.map