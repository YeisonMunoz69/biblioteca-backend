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
let UbicacionService = class UbicacionService {
    constructor(ubicacionRepository) {
        this.ubicacionRepository = ubicacionRepository;
    }
    async create(createUbicacionDto) {
        const ubicacion = this.ubicacionRepository.create(createUbicacionDto);
        return this.ubicacionRepository.save(ubicacion);
    }
    async findAll() {
        return this.ubicacionRepository.find();
    }
    async findOne(id) {
        const ubicacion = await this.ubicacionRepository.findOne({ where: { id } });
        if (!ubicacion) {
            throw new common_1.NotFoundException(`No se encontró una ubicación con el ID ${id}`);
        }
        return ubicacion;
    }
    async findByEdificio(edificio) {
        return this.ubicacionRepository.findByEdificio(edificio);
    }
    async findByPiso(piso) {
        return this.ubicacionRepository.findByPiso(piso);
    }
    async findBySeccion(seccion) {
        return this.ubicacionRepository.findBySeccion(seccion);
    }
    async update(id, updateUbicacionDto) {
        const ubicacion = await this.findOne(id);
        this.ubicacionRepository.merge(ubicacion, updateUbicacionDto);
        return this.ubicacionRepository.save(ubicacion);
    }
    async remove(id) {
        const ubicacion = await this.findOne(id);
        await this.ubicacionRepository.remove(ubicacion);
    }
};
exports.UbicacionService = UbicacionService;
exports.UbicacionService = UbicacionService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [ubicacion_repository_1.UbicacionRepository])
], UbicacionService);
//# sourceMappingURL=ubicacion.service.js.map