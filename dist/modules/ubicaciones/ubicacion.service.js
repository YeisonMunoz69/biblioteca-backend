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
exports.UbicacionService = void 0;
const common_1 = require("@nestjs/common");
const ubicacion_repository_1 = require("./repositories/ubicacion.repository");
const event_bus_service_1 = require("../../common/events/event-bus.service");
const ubicacion_read_model_1 = require("./read-models/ubicacion.read-model");
let UbicacionService = class UbicacionService {
    constructor(ubicacionRepository, ubicacionReadModel, eventBus) {
        this.ubicacionRepository = ubicacionRepository;
        this.ubicacionReadModel = ubicacionReadModel;
        this.eventBus = eventBus;
    }
    async create(createUbicacionDto) {
        const ubicacion = this.ubicacionRepository.create(createUbicacionDto);
        const ubicacionCreada = await this.ubicacionRepository.save(ubicacion);
        await this.eventBus.publish({
            name: 'ubicacion.created',
            data: { id: ubicacionCreada.id },
            timestamp: new Date(),
            aggregateId: ubicacionCreada.id,
        });
        return ubicacionCreada;
    }
    async findAll() {
        try {
            const ubicacionesMongoDb = await this.ubicacionReadModel.findAll();
            if (ubicacionesMongoDb && ubicacionesMongoDb.length > 0) {
                return ubicacionesMongoDb;
            }
        }
        catch (error) {
            console.error('Error al leer de MongoDB, fallback a Oracle:', error);
        }
        return this.ubicacionRepository.find();
    }
    async findOne(id) {
        try {
            const ubicacionMongoDb = await this.ubicacionReadModel.findOne(id);
            if (ubicacionMongoDb) {
                return ubicacionMongoDb;
            }
        }
        catch (error) {
            console.error('Error al leer de MongoDB, fallback a Oracle:', error);
        }
        const ubicacion = await this.ubicacionRepository.findOne({ where: { id } });
        if (!ubicacion) {
            throw new common_1.NotFoundException(`No se encontró una ubicación con el ID ${id}`);
        }
        return ubicacion;
    }
    async findByEdificio(edificio) {
        try {
            const ubicacionesMongoDb = await this.ubicacionReadModel.findByEdificio(edificio);
            if (ubicacionesMongoDb && ubicacionesMongoDb.length > 0) {
                return ubicacionesMongoDb;
            }
        }
        catch (error) {
            console.error('Error al leer de MongoDB, fallback a Oracle:', error);
        }
        return this.ubicacionRepository.findByEdificio(edificio);
    }
    async findByPiso(piso) {
        try {
            const ubicacionesMongoDb = await this.ubicacionReadModel.findByPiso(piso);
            if (ubicacionesMongoDb && ubicacionesMongoDb.length > 0) {
                return ubicacionesMongoDb;
            }
        }
        catch (error) {
            console.error('Error al leer de MongoDB, fallback a Oracle:', error);
        }
        return this.ubicacionRepository.findByPiso(piso);
    }
    async findBySeccion(seccion) {
        try {
            const ubicacionesMongoDb = await this.ubicacionReadModel.findBySeccion(seccion);
            if (ubicacionesMongoDb && ubicacionesMongoDb.length > 0) {
                return ubicacionesMongoDb;
            }
        }
        catch (error) {
            console.error('Error al leer de MongoDB, fallback a Oracle:', error);
        }
        return this.ubicacionRepository.findBySeccion(seccion);
    }
    async update(id, updateUbicacionDto) {
        const ubicacion = await this.findOne(id);
        this.ubicacionRepository.merge(ubicacion, updateUbicacionDto);
        const ubicacionActualizada = await this.ubicacionRepository.save(ubicacion);
        await this.eventBus.publish({
            name: 'ubicacion.updated',
            data: { id: ubicacionActualizada.id },
            timestamp: new Date(),
            aggregateId: ubicacionActualizada.id,
        });
        return ubicacionActualizada;
    }
    async remove(id) {
        const ubicacion = await this.findOne(id);
        await this.ubicacionRepository.remove(ubicacion);
        await this.eventBus.publish({
            name: 'ubicacion.deleted',
            data: { id },
            timestamp: new Date(),
            aggregateId: id,
        });
    }
    async search(query) {
        try {
            return this.ubicacionReadModel.search(query);
        }
        catch (error) {
            console.error('Error al leer de MongoDB, fallback a Oracle:', error);
            return this.ubicacionRepository
                .createQueryBuilder('ubicacion')
                .where('LOWER(ubicacion.edificio) LIKE LOWER(:query)', {
                query: `%${query}%`,
            })
                .orWhere('LOWER(ubicacion.seccion) LIKE LOWER(:query)', {
                query: `%${query}%`,
            })
                .orWhere('LOWER(ubicacion.estanteria) LIKE LOWER(:query)', {
                query: `%${query}%`,
            })
                .limit(20)
                .getMany();
        }
    }
    async getUbicacionesConMasEjemplares(limit = 10) {
        try {
            return this.ubicacionReadModel.getUbicacionesConMasEjemplares(limit);
        }
        catch (error) {
            console.error('Error al leer de MongoDB:', error);
            return [];
        }
    }
    async getUbicacionesConMasDisponibilidad() {
        try {
            return this.ubicacionReadModel.getUbicacionesConMasDisponibilidad();
        }
        catch (error) {
            console.error('Error al leer de MongoDB:', error);
            return [];
        }
    }
    async getEstadisticasPorEdificio() {
        try {
            return this.ubicacionReadModel.getEstadisticasPorEdificio();
        }
        catch (error) {
            console.error('Error al leer de MongoDB:', error);
            return [];
        }
    }
};
exports.UbicacionService = UbicacionService;
exports.UbicacionService = UbicacionService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [ubicacion_repository_1.UbicacionRepository,
        ubicacion_read_model_1.UbicacionReadModel,
        event_bus_service_1.EventBusService])
], UbicacionService);
//# sourceMappingURL=ubicacion.service.js.map