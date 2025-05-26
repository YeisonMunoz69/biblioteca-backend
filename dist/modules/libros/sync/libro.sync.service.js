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
exports.LibroSyncService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const event_bus_service_1 = require("../../../common/events/event-bus.service");
const libro_repository_1 = require("../repositories/libro.repository");
const libro_schema_1 = require("../schemas/libro.schema");
const ejemplar_repository_1 = require("../../ejemplares/repositories/ejemplar.repository");
const prestamo_repository_1 = require("../../prestamos/repositories/prestamo.repository");
let LibroSyncService = class LibroSyncService {
    constructor(eventBus, libroRepository, ejemplarRepository, prestamoRepository, libroModel) {
        this.eventBus = eventBus;
        this.libroRepository = libroRepository;
        this.ejemplarRepository = ejemplarRepository;
        this.prestamoRepository = prestamoRepository;
        this.libroModel = libroModel;
    }
    onModuleInit() {
        this.eventBus.subscribe('libro.created', (data) => this.handleLibroCreated(data));
        this.eventBus.subscribe('libro.updated', (data) => this.handleLibroUpdated(data));
        this.eventBus.subscribe('libro.deleted', (data) => this.handleLibroDeleted(data));
        this.eventBus.subscribe('ejemplar.created', (data) => this.handleEjemplarCreated(data));
        this.eventBus.subscribe('ejemplar.updated', (data) => this.handleEjemplarUpdated(data));
        this.eventBus.subscribe('ejemplar.deleted', (data) => this.handleEjemplarDeleted(data));
        this.eventBus.subscribe('prestamo.created', (data) => this.handlePrestamoCreated(data));
        this.eventBus.subscribe('prestamo.devuelto', (data) => this.handlePrestamoDevuelto(data));
        this.syncAll();
    }
    async syncAll() {
        try {
            console.log('Iniciando sincronización completa de libros...');
            const libros = await this.libroRepository.find({
                relations: [
                    'editorial',
                    'autores',
                    'categorias',
                    'ejemplares',
                    'ejemplares.ubicacion',
                ],
            });
            for (const libro of libros) {
                await this.syncLibro(libro);
            }
            console.log(`Sincronización completa: ${libros.length} libros`);
        }
        catch (error) {
            console.error('Error en sincronización completa de libros:', error);
        }
    }
    async syncLibro(libro) {
        try {
            if (!libro)
                return false;
            const ejemplaresDisponibles = libro.ejemplares?.filter((e) => e.estado === 'disponible').length || 0;
            const ejemplaresPrestados = libro.ejemplares?.filter((e) => e.estado === 'prestado').length || 0;
            const ejemplaresEnReparacion = libro.ejemplares?.filter((e) => e.estado === 'en reparación').length ||
                0;
            let vecesPrestado = 0;
            let ultimoPrestamo = null;
            if (libro.ejemplares && libro.ejemplares.length > 0) {
                const ejemplaresIds = libro.ejemplares.map((e) => e.id);
                const prestamos = await this.prestamoRepository
                    .createQueryBuilder('prestamo')
                    .where('prestamo.ejemplarId IN (:...ejemplaresIds)', {
                    ejemplaresIds,
                })
                    .orderBy('prestamo.fechaPrestamo', 'DESC')
                    .getMany();
                vecesPrestado = prestamos.length;
                if (prestamos.length > 0) {
                    ultimoPrestamo = prestamos[0].fechaPrestamo;
                }
            }
            const ejemplaresMapped = libro.ejemplares?.map((ejemplar) => ({
                id: ejemplar.id,
                estado: ejemplar.estado,
                ubicacion: ejemplar.ubicacion
                    ? {
                        id: ejemplar.ubicacion.id,
                        edificio: ejemplar.ubicacion.edificio,
                        piso: ejemplar.ubicacion.piso,
                        seccion: ejemplar.ubicacion.seccion,
                        estanteria: ejemplar.ubicacion.estanteria,
                    }
                    : undefined,
            })) || [];
            await this.libroModel.findOneAndUpdate({ id: libro.id }, {
                id: libro.id,
                titulo: libro.titulo,
                isbn: libro.isbn,
                anioPublicacion: libro.anioPublicacion,
                editorialId: libro.editorialId,
                idioma: libro.idioma,
                descripcion: libro.descripcion,
                editorial: libro.editorial
                    ? {
                        id: libro.editorial.id,
                        nombre: libro.editorial.nombre,
                        pais: libro.editorial.pais,
                    }
                    : undefined,
                autores: libro.autores?.map((autor) => ({
                    id: autor.id,
                    nombre: autor.nombre,
                    apellido: autor.apellido,
                    nacionalidad: autor.nacionalidad,
                })) || [],
                categorias: libro.categorias?.map((categoria) => ({
                    id: categoria.id,
                    nombre: categoria.nombre,
                    descripcion: categoria.descripcion,
                })) || [],
                ejemplares: ejemplaresMapped,
                estadisticas: {
                    totalEjemplares: libro.ejemplares?.length || 0,
                    disponibles: ejemplaresDisponibles,
                    prestados: ejemplaresPrestados,
                    enReparacion: ejemplaresEnReparacion,
                    vecesPrestado: vecesPrestado,
                    ultimoPrestamo: ultimoPrestamo,
                },
            }, { upsert: true, new: true });
            return true;
        }
        catch (error) {
            console.error(`Error sincronizando libro ID ${libro?.id}:`, error);
            return false;
        }
    }
    async handleLibroCreated(data) {
        const libro = await this.libroRepository.findWithRelaciones(data.id);
        if (libro) {
            await this.syncLibro(libro);
        }
    }
    async handleLibroUpdated(data) {
        const libro = await this.libroRepository.findWithRelaciones(data.id);
        if (libro) {
            await this.syncLibro(libro);
        }
    }
    async handleLibroDeleted(data) {
        await this.libroModel.deleteOne({ id: data.id });
    }
    async handleEjemplarCreated(data) {
        const libro = await this.libroRepository.findWithRelaciones(data.libroId);
        if (libro) {
            await this.syncLibro(libro);
        }
    }
    async handleEjemplarUpdated(data) {
        const ejemplar = await this.ejemplarRepository.findOne({
            where: { id: data.id },
            relations: ['libro'],
        });
        if (ejemplar && ejemplar.libro) {
            const libro = await this.libroRepository.findWithRelaciones(ejemplar.libro.id);
            if (libro) {
                await this.syncLibro(libro);
            }
        }
    }
    async handleEjemplarDeleted(data) {
        if (data.libroId) {
            const libro = await this.libroRepository.findWithRelaciones(data.libroId);
            if (libro) {
                await this.syncLibro(libro);
            }
        }
    }
    async handlePrestamoCreated(data) {
        const prestamo = await this.prestamoRepository.findOne({
            where: { id: data.id },
            relations: ['ejemplar', 'ejemplar.libro'],
        });
        if (prestamo && prestamo.ejemplar && prestamo.ejemplar.libro) {
            const libro = await this.libroRepository.findWithRelaciones(prestamo.ejemplar.libro.id);
            if (libro) {
                await this.syncLibro(libro);
            }
        }
    }
    async handlePrestamoDevuelto(data) {
        const prestamo = await this.prestamoRepository.findOne({
            where: { id: data.id },
            relations: ['ejemplar', 'ejemplar.libro'],
        });
        if (prestamo && prestamo.ejemplar && prestamo.ejemplar.libro) {
            const libro = await this.libroRepository.findWithRelaciones(prestamo.ejemplar.libro.id);
            if (libro) {
                await this.syncLibro(libro);
            }
        }
    }
};
exports.LibroSyncService = LibroSyncService;
exports.LibroSyncService = LibroSyncService = __decorate([
    (0, common_1.Injectable)(),
    __param(4, (0, mongoose_1.InjectModel)(libro_schema_1.LibroDocument.name)),
    __metadata("design:paramtypes", [event_bus_service_1.EventBusService,
        libro_repository_1.LibroRepository,
        ejemplar_repository_1.EjemplarRepository,
        prestamo_repository_1.PrestamoRepository,
        mongoose_2.Model])
], LibroSyncService);
//# sourceMappingURL=libro.sync.service.js.map