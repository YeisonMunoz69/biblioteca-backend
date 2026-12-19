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
exports.PrestamoSyncService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const event_bus_service_1 = require("../../../common/events/event-bus.service");
const prestamo_repository_1 = require("../repositories/prestamo.repository");
const prestamo_schema_1 = require("../schemas/prestamo.schema");
const usuario_repository_1 = require("../../usuarios/repositories/usuario.repository");
const ejemplar_repository_1 = require("../../ejemplares/repositories/ejemplar.repository");
const historial_prestamo_repository_1 = require("../../historial-prestamos/repositories/historial-prestamo.repository");
const date_utils_1 = require("../../../common/utils/date.utils");
let PrestamoSyncService = class PrestamoSyncService {
    constructor(eventBus, prestamoRepository, usuarioRepository, ejemplarRepository, historialRepository, prestamoModel) {
        this.eventBus = eventBus;
        this.prestamoRepository = prestamoRepository;
        this.usuarioRepository = usuarioRepository;
        this.ejemplarRepository = ejemplarRepository;
        this.historialRepository = historialRepository;
        this.prestamoModel = prestamoModel;
    }
    onModuleInit() {
        this.eventBus.subscribe('prestamo.created', (data) => this.handlePrestamoCreated(data));
        this.eventBus.subscribe('prestamo.updated', (data) => this.handlePrestamoUpdated(data));
        this.eventBus.subscribe('prestamo.devuelto', (data) => this.handlePrestamoDevuelto(data));
        this.eventBus.subscribe('prestamo.deleted', async ({ id }) => {
            await this.prestamoModel.deleteOne({ id });
        });
        this.eventBus.subscribe('historial.created', (data) => this.handleHistorialCreated(data));
        this.syncAll();
    }
    async syncAll() {
        try {
            console.log('Iniciando sincronización completa de préstamos...');
            const prestamos = await this.prestamoRepository.find({
                relations: [
                    'usuario',
                    'ejemplar',
                    'ejemplar.libro',
                    'ejemplar.libro.autores',
                    'ejemplar.ubicacion',
                ],
            });
            for (const prestamo of prestamos) {
                await this.syncPrestamo(prestamo);
            }
            console.log(`Sincronización completa: ${prestamos.length} préstamos`);
        }
        catch (error) {
            console.error('Error en sincronización completa de préstamos:', error);
        }
    }
    async syncPrestamo(prestamo) {
        try {
            if (!prestamo)
                return false;
            if (!prestamo.usuario || !prestamo.ejemplar) {
                prestamo = await this.prestamoRepository.findWithRelaciones(prestamo.id);
                if (!prestamo)
                    return false;
            }
            const fechaPrestamo = date_utils_1.DateUtils.toValidDate(prestamo.fechaPrestamo);
            const fechaDevolucionPrevista = date_utils_1.DateUtils.toValidDate(prestamo.fechaDevolucionPrevista);
            const fechaDevolucionReal = date_utils_1.DateUtils.toValidDate(prestamo.fechaDevolucionReal);
            await this.prestamoModel.findOneAndUpdate({ id: prestamo.id }, {
                fechaPrestamo: fechaPrestamo,
                fechaDevolucionPrevista: fechaDevolucionPrevista,
                fechaDevolucionReal: fechaDevolucionReal,
            }, { upsert: true, new: true });
            const historiales = await this.historialRepository.findByPrestamo(prestamo.id);
            let diasRetraso = 0;
            if (prestamo.estado === 'atrasado') {
                const hoy = new Date();
                const fechaDevolucion = new Date(prestamo.fechaDevolucionPrevista);
                const diferencia = hoy.getTime() - fechaDevolucion.getTime();
                diasRetraso = Math.ceil(diferencia / (1000 * 3600 * 24));
            }
            const prestamoDoc = {
                id: prestamo.id,
                usuarioId: prestamo.usuarioId,
                ejemplarId: prestamo.ejemplarId,
                fechaPrestamo: prestamo.fechaPrestamo,
                fechaDevolucionPrevista: prestamo.fechaDevolucionPrevista,
                fechaDevolucionReal: prestamo.fechaDevolucionReal,
                estado: prestamo.estado,
                diasRetraso: diasRetraso,
                usuario: prestamo.usuario
                    ? {
                        id: prestamo.usuario.id,
                        nombre: prestamo.usuario.nombre,
                        apellido: prestamo.usuario.apellido,
                        email: prestamo.usuario.email,
                        tipoUsuario: prestamo.usuario.tipoUsuario,
                    }
                    : null,
                ejemplar: prestamo.ejemplar
                    ? {
                        id: prestamo.ejemplar.id,
                        estado: prestamo.ejemplar.estado,
                        libro: prestamo.ejemplar.libro
                            ? {
                                id: prestamo.ejemplar.libro.id,
                                titulo: prestamo.ejemplar.libro.titulo,
                                isbn: prestamo.ejemplar.libro.isbn,
                                autores: prestamo.ejemplar.libro.autores?.map((autor) => ({
                                    id: autor.id,
                                    nombre: autor.nombre,
                                    apellido: autor.apellido,
                                })) || [],
                            }
                            : null,
                        ubicacion: prestamo.ejemplar.ubicacion
                            ? {
                                id: prestamo.ejemplar.ubicacion.id,
                                edificio: prestamo.ejemplar.ubicacion.edificio,
                                piso: prestamo.ejemplar.ubicacion.piso,
                                seccion: prestamo.ejemplar.ubicacion.seccion,
                                estanteria: prestamo.ejemplar.ubicacion.estanteria,
                            }
                            : null,
                    }
                    : null,
                notificacionEnviada: false,
                historiales: historiales?.map((historial) => ({
                    id: historial.id,
                    estadoAnterior: historial.estadoAnterior,
                    estadoNuevo: historial.estadoNuevo,
                    fechaCambio: historial.fechaCambio,
                })) || [],
            };
            await this.prestamoModel.findOneAndUpdate({ id: prestamo.id }, prestamoDoc, { upsert: true, new: true });
            return true;
        }
        catch (error) {
            console.error(`Error sincronizando préstamo ID ${prestamo?.id}:`, error);
            return false;
        }
    }
    async handlePrestamoCreated(data) {
        const prestamo = await this.prestamoRepository.findWithRelaciones(data.id);
        if (prestamo) {
            await this.syncPrestamo(prestamo);
        }
    }
    async handlePrestamoUpdated(data) {
        const prestamo = await this.prestamoRepository.findWithRelaciones(data.id);
        if (prestamo) {
            await this.syncPrestamo(prestamo);
        }
    }
    async handlePrestamoDevuelto(data) {
        const prestamo = await this.prestamoRepository.findWithRelaciones(data.id);
        if (prestamo) {
            await this.syncPrestamo(prestamo);
        }
    }
    async handleHistorialCreated(data) {
        if (data.prestamoId) {
            const prestamo = await this.prestamoRepository.findWithRelaciones(data.prestamoId);
            if (prestamo) {
                await this.syncPrestamo(prestamo);
            }
        }
    }
};
exports.PrestamoSyncService = PrestamoSyncService;
exports.PrestamoSyncService = PrestamoSyncService = __decorate([
    (0, common_1.Injectable)(),
    __param(5, (0, mongoose_1.InjectModel)(prestamo_schema_1.PrestamoDocument.name)),
    __metadata("design:paramtypes", [event_bus_service_1.EventBusService,
        prestamo_repository_1.PrestamoRepository,
        usuario_repository_1.UsuarioRepository,
        ejemplar_repository_1.EjemplarRepository,
        historial_prestamo_repository_1.HistorialPrestamoRepository,
        mongoose_2.Model])
], PrestamoSyncService);
//# sourceMappingURL=prestamo.sync.service.js.map