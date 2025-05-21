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
exports.EjemplarRepository = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("typeorm");
const ejemplar_entity_1 = require("../entities/ejemplar.entity");
let EjemplarRepository = class EjemplarRepository extends typeorm_1.Repository {
    constructor(dataSource) {
        super(ejemplar_entity_1.Ejemplar, dataSource.createEntityManager());
        this.dataSource = dataSource;
    }
    async findByLibro(libroId) {
        return this.find({
            where: { libroId: libroId },
            relations: ['ubicacion', 'libro'],
        });
    }
    async findByEstado(estado) {
        return this.find({
            where: { estado: estado },
        });
    }
    async findDisponiblesByLibro(libroId) {
        return this.find({
            where: {
                libroId: libroId,
                estado: 'disponible',
            },
        });
    }
    async findByUbicacion(ubicacionId) {
        return this.find({
            where: { ubicacionId: ubicacionId },
        });
    }
    async findWithRelaciones(id) {
        return this.findOne({
            where: { id },
            relations: ['libro', 'ubicacion'],
        });
    }
};
exports.EjemplarRepository = EjemplarRepository;
exports.EjemplarRepository = EjemplarRepository = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [typeorm_1.DataSource])
], EjemplarRepository);
//# sourceMappingURL=ejemplar.repository.js.map