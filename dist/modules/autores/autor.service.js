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
const autor_repository_1 = require("./repositories/autor.repository");
let AutorService = class AutorService {
    constructor(autorRepository) {
        this.autorRepository = autorRepository;
    }
    async create(createAutorDto) {
        const autor = this.autorRepository.create({
            ...createAutorDto,
            fechaNacimiento: createAutorDto.fechaNacimiento
                ? new Date(createAutorDto.fechaNacimiento)
                : null,
        });
        return this.autorRepository.save(autor);
    }
    async findAll() {
        return this.autorRepository.find();
    }
    async findOne(id) {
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
        if (updateAutorDto.fechaNacimiento) {
            updateAutorDto.fechaNacimiento = new Date(updateAutorDto.fechaNacimiento);
        }
        this.autorRepository.merge(autor, updateAutorDto);
        return this.autorRepository.save(autor);
    }
    async remove(id) {
        const autor = await this.findOne(id);
        await this.autorRepository.remove(autor);
    }
};
exports.AutorService = AutorService;
exports.AutorService = AutorService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [autor_repository_1.AutorRepository])
], AutorService);
//# sourceMappingURL=autor.service.js.map