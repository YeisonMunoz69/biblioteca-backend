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
exports.EditorialService = void 0;
const common_1 = require("@nestjs/common");
const editorial_repository_1 = require("./repositories/editorial.repository");
const event_bus_service_1 = require("../../common/events/event-bus.service");
const editorial_read_model_1 = require("./read-models/editorial.read-model");
let EditorialService = class EditorialService {
    constructor(editorialRepository, editorialReadModel, eventBus) {
        this.editorialRepository = editorialRepository;
        this.editorialReadModel = editorialReadModel;
        this.eventBus = eventBus;
    }
    async create(createEditorialDto) {
        const editorial = this.editorialRepository.create(createEditorialDto);
        const editorialCreada = await this.editorialRepository.save(editorial);
        await this.eventBus.publish({
            name: 'editorial.created',
            data: { id: editorialCreada.id },
            timestamp: new Date(),
            aggregateId: editorialCreada.id,
        });
        return editorialCreada;
    }
    async findAll() {
        try {
            const editorialesMongoDb = await this.editorialReadModel.findAll();
            if (editorialesMongoDb && editorialesMongoDb.length > 0) {
                return editorialesMongoDb;
            }
        }
        catch (error) {
            console.error('Error al leer de MongoDB, fallback a Oracle:', error);
        }
        return this.editorialRepository.find();
    }
    async findOne(id) {
        try {
            const editorialMongoDb = await this.editorialReadModel.findOne(id);
            if (editorialMongoDb) {
                return editorialMongoDb;
            }
        }
        catch (error) {
            console.error('Error al leer de MongoDB, fallback a Oracle:', error);
        }
        const editorial = await this.editorialRepository.findOne({ where: { id } });
        if (!editorial) {
            throw new common_1.NotFoundException(`No se encontró una editorial con el ID ${id}`);
        }
        return editorial;
    }
    async findWithLibros() {
        try {
            const editorialesMongoDb = await this.editorialReadModel.findWithLibros();
            if (editorialesMongoDb && editorialesMongoDb.length > 0) {
                return editorialesMongoDb;
            }
        }
        catch (error) {
            console.error('Error al leer de MongoDB, fallback a Oracle:', error);
        }
        return this.editorialRepository.findWithLibros();
    }
    async findByNombre(nombre) {
        try {
            const editorialesMongoDb = await this.editorialReadModel.findByNombre(nombre);
            if (editorialesMongoDb && editorialesMongoDb.length > 0) {
                return editorialesMongoDb;
            }
        }
        catch (error) {
            console.error('Error al leer de MongoDB, fallback a Oracle:', error);
        }
        return this.editorialRepository.findByNombre(nombre);
    }
    async update(id, updateEditorialDto) {
        const editorial = await this.findOne(id);
        this.editorialRepository.merge(editorial, updateEditorialDto);
        const editorialActualizada = await this.editorialRepository.save(editorial);
        await this.eventBus.publish({
            name: 'editorial.updated',
            data: { id: editorialActualizada.id },
            timestamp: new Date(),
            aggregateId: editorialActualizada.id,
        });
        return editorialActualizada;
    }
    async remove(id) {
        const editorial = await this.findOne(id);
        await this.editorialRepository.remove(editorial);
        await this.eventBus.publish({
            name: 'editorial.deleted',
            data: { id },
            timestamp: new Date(),
            aggregateId: id,
        });
    }
    async getEditorialesPopulares(limit = 10) {
        try {
            return this.editorialReadModel.getEditorialesPopulares(limit);
        }
        catch (error) {
            console.error('Error al leer de MongoDB:', error);
            return [];
        }
    }
    async search(query) {
        try {
            return this.editorialReadModel.search(query);
        }
        catch (error) {
            console.error('Error al leer de MongoDB, fallback a Oracle:', error);
            return this.editorialRepository
                .createQueryBuilder('editorial')
                .where('LOWER(editorial.nombre) LIKE LOWER(:query)', {
                query: `%${query}%`,
            })
                .orWhere('LOWER(editorial.pais) LIKE LOWER(:query)', {
                query: `%${query}%`,
            })
                .limit(20)
                .getMany();
        }
    }
};
exports.EditorialService = EditorialService;
exports.EditorialService = EditorialService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [editorial_repository_1.EditorialRepository,
        editorial_read_model_1.EditorialReadModel,
        event_bus_service_1.EventBusService])
], EditorialService);
//# sourceMappingURL=editorial.service.js.map