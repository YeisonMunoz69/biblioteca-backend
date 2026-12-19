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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.HistorialPrestamoSyncService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const event_bus_service_1 = require("../../../common/events/event-bus.service");
const historial_prestamo_repository_1 = require("../repositories/historial-prestamo.repository");
const historial_prestamo_schema_1 = require("../schemas/historial-prestamo.schema");
const prestamo_repository_1 = require("../../prestamos/repositories/prestamo.repository");
const usuario_repository_1 = require("../../usuarios/repositories/usuario.repository");
const ejemplar_repository_1 = require("../../ejemplares/repositories/ejemplar.repository");
const date_utils_1 = require("../../../common/utils/date.utils");
let HistorialPrestamoSyncService = class HistorialPrestamoSyncService {
    constructor(eventBus, historialRepository, prestamoRepository, usuarioRepository, ejemplarRepository, historialModel) {
        this.eventBus = eventBus;
        this.historialRepository = historialRepository;
        this.prestamoRepository = prestamoRepository;
        this.usuarioRepository = usuarioRepository;
        this.ejemplarRepository = ejemplarRepository;
        this.historialModel = historialModel;
    }
    onModuleInit() {
        this.eventBus.subscribe('historial.created', (data) => this.handleHistorialCreated(data));
        for (const evento of ['prestamo.devuelto', 'prestamo.updated']) {
            this.eventBus.subscribe(evento, async ({ id }) => {
                const cambios = await this.historialRepository.findByPrestamo(id);
                for (const cambio of cambios)
                    await this.syncHistorial(cambio);
            });
        }
        this.syncAll();
    }
    async syncAll() {
        try {
            console.log('Iniciando sincronización completa de historial de préstamos...');
            const historiales = await this.historialRepository.find({
                relations: ['prestamo'],
            });
            for (const historial of historiales) {
                await this.syncHistorial(historial);
            }
            console.log(`Sincronización completa: ${historiales.length} registros de historial`);
        }
        catch (error) {
            console.error('Error en sincronización completa de historial de préstamos:', error);
        }
    }
    async syncHistorial(historial) {
        try {
            if (!historial)
                return false;
            if (!historial.prestamo) {
                historial = await this.historialRepository.findOne({
                    where: { id: historial.id },
                    relations: ['prestamo'],
                });
                if (!historial)
                    return false;
            }
            const usuario = await this.usuarioRepository.findOne({
                where: { id: historial.usuarioId },
            });
            const ejemplar = await this.ejemplarRepository.findOne({
                where: { id: historial.ejemplarId },
                relations: ['libro'],
            });
            let tipoTransaccion = 'cambio_estado';
            if (historial.estadoAnterior === '' &&
                historial.estadoNuevo === 'activo') {
                tipoTransaccion = 'prestamo';
            }
            else if (historial.estadoAnterior === 'activo' &&
                historial.estadoNuevo === 'devuelto') {
                tipoTransaccion = 'devolucion';
            }
            else if (historial.estadoAnterior === 'activo' &&
                historial.estadoNuevo === 'activo') {
                tipoTransaccion = 'renovacion';
            }
            const metadatos = {
                diasPrestamo: 0,
                enTiempo: true,
                diasRetraso: 0,
            };
            if (tipoTransaccion === 'devolucion' && historial.prestamo) {
                const fechaPrestamo = date_utils_1.DateUtils.toValidDate(historial.prestamo.fechaPrestamo);
                const fechaDevolucion = date_utils_1.DateUtils.toValidDate(historial.prestamo.fechaDevolucionReal);
                if (fechaPrestamo && fechaDevolucion) {
                    const tiempoPrestamo = fechaDevolucion.getTime() - fechaPrestamo.getTime();
                    metadatos.diasPrestamo = Math.round(tiempoPrestamo / (1000 * 3600 * 24));
                    const fechaDevolucionPrevista = date_utils_1.DateUtils.toValidDate(historial.prestamo.fechaDevolucionPrevista);
                    if (fechaDevolucionPrevista) {
                        if (fechaDevolucion > fechaDevolucionPrevista) {
                            metadatos.enTiempo = false;
                            const tiempoRetraso = fechaDevolucion.getTime() - fechaDevolucionPrevista.getTime();
                            metadatos.diasRetraso = Math.round(tiempoRetraso / (1000 * 3600 * 24));
                        }
                    }
                }
            }
            await this.historialModel.findOneAndUpdate({ id: historial.id }, {
                id: historial.id,
                prestamoId: historial.prestamoId,
                usuarioId: historial.usuarioId,
                ejemplarId: historial.ejemplarId,
                estadoAnterior: historial.estadoAnterior,
                estadoNuevo: historial.estadoNuevo,
                fechaCambio: historial.fechaCambio,
                usuarioDb: historial.usuarioDb,
                prestamo: historial.prestamo
                    ? {
                        id: historial.prestamo.id,
                        fechaPrestamo: historial.prestamo.fechaPrestamo,
                        fechaDevolucionPrevista: historial.prestamo.fechaDevolucionPrevista,
                        fechaDevolucionReal: historial.prestamo.fechaDevolucionReal,
                        estado: historial.prestamo.estado,
                    }
                    : null,
                usuario: usuario
                    ? {
                        id: usuario.id,
                        nombre: usuario.nombre,
                        apellido: usuario.apellido,
                        email: usuario.email,
                        tipoUsuario: usuario.tipoUsuario,
                    }
                    : null,
                ejemplar: ejemplar
                    ? {
                        id: ejemplar.id,
                        estado: ejemplar.estado,
                        libro: ejemplar.libro
                            ? {
                                id: ejemplar.libro.id,
                                titulo: ejemplar.libro.titulo,
                                isbn: ejemplar.libro.isbn,
                            }
                            : null,
                    }
                    : null,
                tipoTransaccion,
                metadatos,
            }, { upsert: true, new: true });
            return true;
        }
        catch (error) {
            console.error(`Error sincronizando historial ID ${historial?.id}:`, error);
            return false;
        }
    }
    async handleHistorialCreated(data) {
        const historial = await this.historialRepository.findOne({
            where: { id: data.id },
            relations: ['prestamo'],
        });
        if (historial) {
            await this.syncHistorial(historial);
        }
    }
};
exports.HistorialPrestamoSyncService = HistorialPrestamoSyncService;
exports.HistorialPrestamoSyncService = HistorialPrestamoSyncService = __decorate([
    (0, common_1.Injectable)(),
    __param(5, (0, mongoose_1.InjectModel)(historial_prestamo_schema_1.HistorialPrestamoDocument.name)),
    __metadata("design:paramtypes", [event_bus_service_1.EventBusService,
        historial_prestamo_repository_1.HistorialPrestamoRepository,
        prestamo_repository_1.PrestamoRepository,
        usuario_repository_1.UsuarioRepository,
        ejemplar_repository_1.EjemplarRepository,
        mongoose_2.Model])
], HistorialPrestamoSyncService);
//# sourceMappingURL=historial-prestamo.sync.service.js.map