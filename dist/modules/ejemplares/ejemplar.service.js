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
let EjemplarService = class EjemplarService {
    constructor(ejemplarRepository) {
        this.ejemplarRepository = ejemplarRepository;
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
        return this.ejemplarRepository.save(ejemplar);
    }
    async findAll() {
        return this.ejemplarRepository.find({
            relations: ['libro', 'ubicacion'],
        });
    }
    async findOne(id) {
        const ejemplar = await this.ejemplarRepository.findWithRelaciones(id);
        if (!ejemplar) {
            throw new common_1.NotFoundException(`No se encontró un ejemplar con el ID ${id}`);
        }
        return ejemplar;
    }
    async findByLibro(libroId) {
        return this.ejemplarRepository.findByLibro(libroId);
    }
    async findByEstado(estado) {
        return this.ejemplarRepository.findByEstado(estado);
    }
    async findDisponiblesByLibro(libroId) {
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
        return this.ejemplarRepository.save(ejemplar);
    }
    async cambiarEstado(id, nuevoEstado) {
        const estadosValidos = ['disponible', 'prestado', 'en reparación'];
        if (!estadosValidos.includes(nuevoEstado)) {
            throw new common_1.BadRequestException(`Estado inválido. Debe ser uno de: ${estadosValidos.join(', ')}`);
        }
        const ejemplar = await this.findOne(id);
        ejemplar.estado = nuevoEstado;
        return this.ejemplarRepository.save(ejemplar);
    }
    async remove(id) {
        const ejemplar = await this.findOne(id);
        await this.ejemplarRepository.remove(ejemplar);
    }
};
exports.EjemplarService = EjemplarService;
exports.EjemplarService = EjemplarService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [ejemplar_repository_1.EjemplarRepository])
], EjemplarService);
//# sourceMappingURL=ejemplar.service.js.map