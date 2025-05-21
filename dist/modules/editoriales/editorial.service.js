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
let EditorialService = class EditorialService {
    constructor(editorialRepository) {
        this.editorialRepository = editorialRepository;
    }
    async create(createEditorialDto) {
        const editorial = this.editorialRepository.create(createEditorialDto);
        return this.editorialRepository.save(editorial);
    }
    async findAll() {
        return this.editorialRepository.find();
    }
    async findOne(id) {
        const editorial = await this.editorialRepository.findOne({ where: { id } });
        if (!editorial) {
            throw new common_1.NotFoundException(`No se encontró una editorial con el ID ${id}`);
        }
        return editorial;
    }
    async findWithLibros() {
        return this.editorialRepository.findWithLibros();
    }
    async findByNombre(nombre) {
        return this.editorialRepository.findByNombre(nombre);
    }
    async update(id, updateEditorialDto) {
        const editorial = await this.findOne(id);
        this.editorialRepository.merge(editorial, updateEditorialDto);
        return this.editorialRepository.save(editorial);
    }
    async remove(id) {
        const editorial = await this.findOne(id);
        await this.editorialRepository.remove(editorial);
    }
};
exports.EditorialService = EditorialService;
exports.EditorialService = EditorialService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [editorial_repository_1.EditorialRepository])
], EditorialService);
//# sourceMappingURL=editorial.service.js.map