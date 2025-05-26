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
exports.EjemplarSyncService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const event_bus_service_1 = require("../../../common/events/event-bus.service");
const ejemplar_repository_1 = require("../repositories/ejemplar.repository");
const ejemplar_schema_1 = require("../schemas/ejemplar.schema");
const prestamo_repository_1 = require("../../prestamos/repositories/prestamo.repository");
const date_utils_1 = require("../../../common/utils/date.utils");
let EjemplarSyncService = class EjemplarSyncService {
    constructor(eventBus, ejemplarRepository, prestamoRepository, ejemplarModel) {
        this.eventBus = eventBus;
        this.ejemplarRepository = ejemplarRepository;
        this.prestamoRepository = prestamoRepository;
        this.ejemplarModel = ejemplarModel;
    }
    onModuleInit() {
        this.eventBus.subscribe('ejemplar.created', (data) => this.handleEjemplarCreated(data));
        this.eventBus.subscribe('ejemplar.updated', (data) => this.handleEjemplarUpdated(data));
        this.eventBus.subscribe('ejemplar.deleted', (data) => this.handleEjemplarDeleted(data));
        this.eventBus.subscribe('prestamo.created', (data) => this.handlePrestamoCreated(data));
        this.eventBus.subscribe('prestamo.devuelto', (data) => this.handlePrestamoDevuelto(data));
        this.syncAll();
    }
    async syncAll() {
        try {
            console.log('Iniciando sincronización completa de ejemplares...');
            const ejemplares = await this.ejemplarRepository.find({
                relations: ['libro', 'libro.autores', 'ubicacion'],
            });
            for (const ejemplar of ejemplares) {
                await this.syncEjemplar(ejemplar);
            }
            console.log(`Sincronización completa: ${ejemplares.length} ejemplares`);
        }
        catch (error) {
            console.error('Error en sincronización completa de ejemplares:', error);
        }
    }
    async syncEjemplar(ejemplar) {
        try {
            if (!ejemplar)
                return false;
            if (!ejemplar.libro || !ejemplar.ubicacion) {
                ejemplar = await this.ejemplarRepository.findOne({
                    where: { id: ejemplar.id },
                    relations: ['libro', 'libro.autores', 'ubicacion'],
                });
                if (!ejemplar)
                    return false;
            }
            let prestamoActual = null;
            let historialPrestamos = [];
            const estadisticas = {
                vecesPrestado: 0,
                tiempoPromedioDevolucion: 0,
                ultimoPrestamo: null,
                tiempoDisponibilidad: 0,
            };
            const prestamosHistorial = await this.prestamoRepository.find({
                where: { ejemplarId: ejemplar.id, estado: 'devuelto' },
                relations: ['usuario'],
                order: { fechaPrestamo: 'DESC' },
                take: 10,
            });
            const fechaAdquisicion = date_utils_1.DateUtils.toValidDate(ejemplar.fechaAdquisicion);
            if (ejemplar.estado === 'disponible') {
                const ultimaDevolucion = prestamosHistorial.length > 0
                    ? date_utils_1.DateUtils.toValidDate(prestamosHistorial[0].fechaDevolucionReal)
                    : null;
                const fechaInicio = ultimaDevolucion || fechaAdquisicion || new Date();
                const ahora = new Date();
                estadisticas.tiempoDisponibilidad = fechaInicio
                    ? date_utils_1.DateUtils.daysDifference(fechaInicio, ahora) || 0
                    : 0;
            }
            if (ejemplar.estado === 'prestado') {
                const prestamo = await this.prestamoRepository.findOne({
                    where: { ejemplarId: ejemplar.id, estado: 'activo' },
                    relations: ['usuario'],
                });
                if (prestamo) {
                    prestamoActual = {
                        id: prestamo.id,
                        usuarioId: prestamo.usuarioId,
                        fechaPrestamo: prestamo.fechaPrestamo,
                        fechaDevolucionPrevista: prestamo.fechaDevolucionPrevista,
                        usuario: prestamo.usuario
                            ? {
                                id: prestamo.usuario.id,
                                nombre: prestamo.usuario.nombre,
                                apellido: prestamo.usuario.apellido,
                                email: prestamo.usuario.email,
                            }
                            : null,
                    };
                }
            }
            if (prestamosHistorial && prestamosHistorial.length > 0) {
                historialPrestamos = prestamosHistorial.map((p) => ({
                    id: p.id,
                    fechaPrestamo: p.fechaPrestamo,
                    fechaDevolucion: p.fechaDevolucionReal,
                    usuario: p.usuario
                        ? {
                            id: p.usuario.id,
                            nombre: `${p.usuario.nombre} ${p.usuario.apellido}`,
                        }
                        : null,
                }));
                estadisticas.vecesPrestado = prestamosHistorial.length;
                if (prestamosHistorial.length > 0) {
                    let tiempoTotalDevolucion = 0;
                    let prestamosConDevolucion = 0;
                    prestamosHistorial.forEach((p) => {
                        if (p.fechaPrestamo && p.fechaDevolucionReal) {
                            const fechaPrestamo = date_utils_1.DateUtils.toValidDate(p.fechaPrestamo);
                            const fechaDevolucion = date_utils_1.DateUtils.toValidDate(p.fechaDevolucionReal);
                            if (fechaPrestamo && fechaDevolucion) {
                                const tiempoPrestamo = fechaDevolucion.getTime() - fechaPrestamo.getTime();
                                const diasPrestamo = tiempoPrestamo / (1000 * 3600 * 24);
                                tiempoTotalDevolucion += diasPrestamo;
                                prestamosConDevolucion++;
                            }
                        }
                    });
                    if (prestamosConDevolucion > 0) {
                        estadisticas.tiempoPromedioDevolucion =
                            tiempoTotalDevolucion / prestamosConDevolucion;
                    }
                    estadisticas.ultimoPrestamo = prestamosHistorial[0].fechaPrestamo;
                }
            }
            await this.ejemplarModel.findOneAndUpdate({ id: ejemplar.id }, {
                id: ejemplar.id,
                libroId: ejemplar.libroId,
                estado: ejemplar.estado,
                ubicacionId: ejemplar.ubicacionId,
                fechaAdquisicion: ejemplar.fechaAdquisicion,
                libro: ejemplar.libro
                    ? {
                        id: ejemplar.libro.id,
                        titulo: ejemplar.libro.titulo,
                        isbn: ejemplar.libro.isbn,
                        autores: ejemplar.libro.autores?.map((autor) => ({
                            id: autor.id,
                            nombre: autor.nombre,
                            apellido: autor.apellido,
                        })) || [],
                    }
                    : null,
                ubicacion: ejemplar.ubicacion
                    ? {
                        id: ejemplar.ubicacion.id,
                        edificio: ejemplar.ubicacion.edificio,
                        piso: ejemplar.ubicacion.piso,
                        seccion: ejemplar.ubicacion.seccion,
                        estanteria: ejemplar.ubicacion.estanteria,
                    }
                    : null,
                prestamoActual,
                historialPrestamos,
                estadisticas,
            }, { upsert: true, new: true });
            return true;
        }
        catch (error) {
            console.error(`Error sincronizando ejemplar ID ${ejemplar?.id}:`, error);
            return false;
        }
    }
    async handleEjemplarCreated(data) {
        const ejemplar = await this.ejemplarRepository.findOne({
            where: { id: data.id },
            relations: ['libro', 'libro.autores', 'ubicacion'],
        });
        if (ejemplar) {
            await this.syncEjemplar(ejemplar);
        }
    }
    async handleEjemplarUpdated(data) {
        const ejemplar = await this.ejemplarRepository.findOne({
            where: { id: data.id },
            relations: ['libro', 'libro.autores', 'ubicacion'],
        });
        if (ejemplar) {
            await this.syncEjemplar(ejemplar);
        }
    }
    async handleEjemplarDeleted(data) {
        await this.ejemplarModel.deleteOne({ id: data.id });
    }
    async handlePrestamoCreated(data) {
        if (data.ejemplarId) {
            const ejemplar = await this.ejemplarRepository.findOne({
                where: { id: data.ejemplarId },
                relations: ['libro', 'libro.autores', 'ubicacion'],
            });
            if (ejemplar) {
                await this.syncEjemplar(ejemplar);
            }
        }
    }
    async handlePrestamoDevuelto(data) {
        if (data.ejemplarId) {
            const ejemplar = await this.ejemplarRepository.findOne({
                where: { id: data.ejemplarId },
                relations: ['libro', 'libro.autores', 'ubicacion'],
            });
            if (ejemplar) {
                await this.syncEjemplar(ejemplar);
            }
        }
    }
};
exports.EjemplarSyncService = EjemplarSyncService;
exports.EjemplarSyncService = EjemplarSyncService = __decorate([
    (0, common_1.Injectable)(),
    __param(3, (0, mongoose_1.InjectModel)(ejemplar_schema_1.EjemplarDocument.name)),
    __metadata("design:paramtypes", [event_bus_service_1.EventBusService,
        ejemplar_repository_1.EjemplarRepository,
        prestamo_repository_1.PrestamoRepository,
        mongoose_2.Model])
], EjemplarSyncService);
//# sourceMappingURL=ejemplar.sync.service.js.map