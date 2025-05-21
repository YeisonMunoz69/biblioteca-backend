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
let AutorService = class AutorService {
    constructor(autorRepository) {
        this.autorRepository = autorRepository;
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