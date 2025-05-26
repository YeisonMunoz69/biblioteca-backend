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
Object.defineProperty(exports, "__esModule", { value: true });
exports.EjemplarService = void 0;
const common_1 = require("@nestjs/common");
const ejemplar_repository_1 = require("./repositories/ejemplar.repository");
const event_bus_service_1 = require("../../common/events/event-bus.service");
const ejemplar_read_model_1 = require("./read-models/ejemplar.read-model");
let EjemplarService = class EjemplarService {
    constructor(ejemplarRepository, ejemplarReadModel, eventBus) {
        this.ejemplarRepository = ejemplarRepository;
        this.ejemplarReadModel = ejemplarReadModel;
        this.eventBus = eventBus;
    }
    async create(createEjemplarDto) {
        const ejemplar = this.ejemplarRepository.create({
            ...createEjemplarDto,
        });
        if (createEjemplarDto.fechaAdquisicion) {
            try {
                const fecha = new Date(createEjemplarDto.fechaAdquisicion);
                if (isNaN(fecha.getTime())) {
                    throw new Error('Fecha inválida');
                }
                fecha.setUTCHours(0, 0, 0, 0);
                ejemplar.fechaAdquisicion = fecha;
            }
            catch (error) {
                throw new common_1.BadRequestException('Formato de fecha inválido para fechaAdquisicion');
            }
        }
        else {
            ejemplar.fechaAdquisicion = new Date();
        }
        const ejemplarCreado = await this.ejemplarRepository.save(ejemplar);
        await this.eventBus.publish({
            name: 'ejemplar.created',
            data: { id: ejemplarCreado.id, libroId: ejemplarCreado.libroId },
            timestamp: new Date(),
            aggregateId: ejemplarCreado.id,
        });
        return ejemplarCreado;
    }
    async findAll() {
        try {
            const ejemplaresMongoDb = await this.ejemplarReadModel.findAll();
            if (ejemplaresMongoDb && ejemplaresMongoDb.length > 0) {
                return ejemplaresMongoDb;
            }
        }
        catch (error) {
            console.error('Error al leer de MongoDB, fallback a Oracle:', error);
        }
        return this.ejemplarRepository.find({
            relations: ['libro', 'ubicacion'],
        });
    }
    async findOne(id) {
        try {
            const ejemplarMongoDb = await this.ejemplarReadModel.findOne(id);
            if (ejemplarMongoDb) {
                return ejemplarMongoDb;
            }
        }
        catch (error) {
            console.error('Error al leer de MongoDB, fallback a Oracle:', error);
        }
        const ejemplar = await this.ejemplarRepository.findWithRelaciones(id);
        if (!ejemplar) {
            throw new common_1.NotFoundException(`No se encontró un ejemplar con el ID ${id}`);
        }
        return ejemplar;
    }
    async findByLibro(libroId) {
        try {
            const ejemplaresMongoDb = await this.ejemplarReadModel.findByLibro(libroId);
            if (ejemplaresMongoDb && ejemplaresMongoDb.length > 0) {
                return ejemplaresMongoDb;
            }
        }
        catch (error) {
            console.error('Error al leer de MongoDB, fallback a Oracle:', error);
        }
        return this.ejemplarRepository.findByLibro(libroId);
    }
    async findByEstado(estado) {
        try {
            const ejemplaresMongoDb = await this.ejemplarReadModel.findByEstado(estado);
            if (ejemplaresMongoDb && ejemplaresMongoDb.length > 0) {
                return ejemplaresMongoDb;
            }
        }
        catch (error) {
            console.error('Error al leer de MongoDB, fallback a Oracle:', error);
        }
        return this.ejemplarRepository.findByEstado(estado);
    }
    async findDisponiblesByLibro(libroId) {
        try {
            const ejemplaresMongoDb = await this.ejemplarReadModel.findDisponiblesByLibro(libroId);
            if (ejemplaresMongoDb && ejemplaresMongoDb.length > 0) {
                return ejemplaresMongoDb;
            }
        }
        catch (error) {
            console.error('Error al leer de MongoDB, fallback a Oracle:', error);
        }
        return this.ejemplarRepository.findDisponiblesByLibro(libroId);
    }
    async update(id, updateEjemplarDto) {
        const ejemplar = await this.findOne(id);
        const dtoCopy = { ...updateEjemplarDto };
        if (dtoCopy.fechaAdquisicion) {
            try {
                const fecha = new Date(dtoCopy.fechaAdquisicion);
                if (isNaN(fecha.getTime())) {
                    throw new Error('Fecha inválida');
                }
                fecha.setUTCHours(0, 0, 0, 0);
                ejemplar.fechaAdquisicion = fecha;
                delete dtoCopy.fechaAdquisicion;
            }
            catch (error) {
                throw new common_1.BadRequestException('Formato de fecha inválido para fechaAdquisicion');
            }
        }
        this.ejemplarRepository.merge(ejemplar, dtoCopy);
        const ejemplarActualizado = await this.ejemplarRepository.save(ejemplar);
        await this.eventBus.publish({
            name: 'ejemplar.updated',
            data: {
                id: ejemplarActualizado.id,
                libroId: ejemplarActualizado.libroId,
            },
            timestamp: new Date(),
            aggregateId: ejemplarActualizado.id,
        });
        return ejemplarActualizado;
    }
    async cambiarEstado(id, nuevoEstado) {
        const estadosValidos = ['disponible', 'prestado', 'en reparación'];
        if (!estadosValidos.includes(nuevoEstado)) {
            throw new common_1.BadRequestException(`Estado inválido. Debe ser uno de: ${estadosValidos.join(', ')}`);
        }
        const ejemplar = await this.findOne(id);
        ejemplar.estado = nuevoEstado;
        const ejemplarActualizado = await this.ejemplarRepository.save(ejemplar);
        await this.eventBus.publish({
            name: 'ejemplar.updated',
            data: {
                id: ejemplarActualizado.id,
                libroId: ejemplarActualizado.libroId,
            },
            timestamp: new Date(),
            aggregateId: ejemplarActualizado.id,
        });
        return ejemplarActualizado;
    }
    async remove(id) {
        const ejemplar = await this.findOne(id);
        const libroId = ejemplar.libroId;
        await this.ejemplarRepository.remove(ejemplar);
        await this.eventBus.publish({
            name: 'ejemplar.deleted',
            data: { id, libroId },
            timestamp: new Date(),
            aggregateId: id,
        });
    }
    async countByLibro(libroId) {
        try {
            return this.ejemplarReadModel.countByLibro(libroId);
        }
        catch (error) {
            console.error('Error al leer de MongoDB, fallback a Oracle:', error);
            const ejemplares = await this.ejemplarRepository.findByLibro(libroId);
            const counts = {
                total: ejemplares.length,
                disponibles: ejemplares.filter((e) => e.estado === 'disponible').length,
                prestados: ejemplares.filter((e) => e.estado === 'prestado').length,
                enReparacion: ejemplares.filter((e) => e.estado === 'en reparación')
                    .length,
            };
            return counts;
        }
    }
    async findMasPrestados(limit = 10) {
        try {
            return this.ejemplarReadModel.findMasPrestados(limit);
        }
        catch (error) {
            console.error('Error al leer de MongoDB:', error);
            return [];
        }
    }
    async search(query) {
        try {
            return this.ejemplarReadModel.search(query);
        }
        catch (error) {
            console.error('Error al leer de MongoDB:', error);
            return [];
        }
    }
};
exports.EjemplarService = EjemplarService;
exports.EjemplarService = EjemplarService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [ejemplar_repository_1.EjemplarRepository,
        ejemplar_read_model_1.EjemplarReadModel,
        event_bus_service_1.EventBusService])
], EjemplarService);
//# sourceMappingURL=ejemplar.service.js.map