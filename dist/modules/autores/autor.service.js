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
exports.AutorService = void 0;
const common_1 = require("@nestjs/common");
const autor_entity_1 = require("./entities/autor.entity");
const autor_repository_1 = require("./repositories/autor.repository");
const event_bus_service_1 = require("../../common/events/event-bus.service");
const autor_read_model_1 = require("./read-models/autor.read-model");
let AutorService = class AutorService {
    constructor(autorRepository, eventBus, autorReadModel) {
        this.autorRepository = autorRepository;
        this.eventBus = eventBus;
        this.autorReadModel = autorReadModel;
    }
    async create(createAutorDto) {
        const autor = new autor_entity_1.Autor();
        autor.nombre = createAutorDto.nombre;
        autor.apellido = createAutorDto.apellido;
        autor.nacionalidad = createAutorDto.nacionalidad;
        if (createAutorDto.fechaNacimiento) {
            try {
                const fecha = new Date(createAutorDto.fechaNacimiento);
                if (isNaN(fecha.getTime())) {
                    throw new Error('Fecha inválida');
                }
                fecha.setUTCHours(0, 0, 0, 0);
                autor.fechaNacimiento = fecha;
            }
            catch (error) {
                throw new common_1.BadRequestException('Formato de fecha inválido para fechaNacimiento');
            }
        }
        const autorCreado = await this.autorRepository.save(autor);
        await this.eventBus.publish({
            name: 'autor.created',
            data: { id: autorCreado.id },
            timestamp: new Date(),
            aggregateId: autorCreado.id,
        });
        return autorCreado;
    }
    async findAll() {
        try {
            const autoresMongoDb = await this.autorReadModel.findAll();
            if (autoresMongoDb && autoresMongoDb.length > 0) {
                return autoresMongoDb;
            }
        }
        catch (error) {
            console.error('Error al leer de MongoDB, fallback a Oracle:', error);
        }
        return this.autorRepository.find();
    }
    async findOne(id) {
        try {
            const autorMongoDb = await this.autorReadModel.findOne(id);
            if (autorMongoDb) {
                return autorMongoDb;
            }
        }
        catch (error) {
            console.error('Error al leer de MongoDB, fallback a Oracle:', error);
        }
        const autor = await this.autorRepository.findOne({ where: { id } });
        if (!autor) {
            throw new common_1.NotFoundException(`No se encontró un autor con el ID ${id}`);
        }
        return autor;
    }
    async findByNombre(nombre, apellido) {
        return this.autorRepository.findByNombre(nombre, apellido);
    }
    async findByNacionalidad(nacionalidad) {
        return this.autorRepository.findByNacionalidad(nacionalidad);
    }
    async findWithLibros() {
        return this.autorRepository.findWithLibros();
    }
    async update(id, updateAutorDto) {
        const autor = await this.findOne(id);
        const dtoCopy = { ...updateAutorDto };
        if (dtoCopy.fechaNacimiento) {
            try {
                const fecha = new Date(dtoCopy.fechaNacimiento);
                if (isNaN(fecha.getTime())) {
                    throw new Error('Fecha inválida');
                }
                fecha.setUTCHours(0, 0, 0, 0);
                autor.fechaNacimiento = fecha;
                delete dtoCopy.fechaNacimiento;
            }
            catch (error) {
                throw new common_1.BadRequestException('Formato de fecha inválido para fechaNacimiento');
            }
        }
        this.autorRepository.merge(autor, dtoCopy);
        const autorActualizado = await this.autorRepository.save(autor);
        await this.eventBus.publish({
            name: 'autor.updated',
            data: { id: autor.id },
            timestamp: new Date(),
            aggregateId: autor.id,
        });
        return autorActualizado;
    }
    async remove(id) {
        const autor = await this.findOne(id);
        await this.autorRepository.remove(autor);
        await this.eventBus.publish({
            name: 'autor.deleted',
            data: { id },
            timestamp: new Date(),
            aggregateId: id,
        });
    }
};
exports.AutorService = AutorService;
exports.AutorService = AutorService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [autor_repository_1.AutorRepository,
        event_bus_service_1.EventBusService,
        autor_read_model_1.AutorReadModel])
], AutorService);
//# sourceMappingURL=autor.service.js.map