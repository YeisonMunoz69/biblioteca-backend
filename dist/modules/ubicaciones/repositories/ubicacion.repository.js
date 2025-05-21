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
exports.UbicacionRepository = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("typeorm");
const ubicacion_entity_1 = require("../entities/ubicacion.entity");
let UbicacionRepository = class UbicacionRepository extends typeorm_1.Repository {
    constructor(dataSource) {
        super(ubicacion_entity_1.Ubicacion, dataSource.createEntityManager());
        this.dataSource = dataSource;
    }
    async findByEdificio(edificio) {
        return this.find({
            where: { edificio: edificio },
        });
    }
    async findByPiso(piso) {
        return this.find({
            where: { piso: piso },
        });
    }
    async findBySeccion(seccion) {
        return this.find({
            where: { seccion: seccion },
        });
    }
    async findByEstanteria(estanteria) {
        return this.find({
            where: { estanteria: estanteria },
        });
    }
};
exports.UbicacionRepository = UbicacionRepository;
exports.UbicacionRepository = UbicacionRepository = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [typeorm_1.DataSource])
], UbicacionRepository);
//# sourceMappingURL=ubicacion.repository.js.map