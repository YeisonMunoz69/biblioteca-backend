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
exports.CategoriaService = void 0;
const common_1 = require("@nestjs/common");
const categoria_repository_1 = require("./repositories/categoria.repository");
let CategoriaService = class CategoriaService {
    constructor(categoriaRepository) {
        this.categoriaRepository = categoriaRepository;
    }
    async create(createCategoriaDto) {
        if (createCategoriaDto.categoriaPadreId) {
            const categoriaPadre = await this.categoriaRepository.findOne({
                where: { id: createCategoriaDto.categoriaPadreId },
            });
            if (!categoriaPadre) {
                throw new common_1.NotFoundException(`No se encontró la categoría padre con ID ${createCategoriaDto.categoriaPadreId}`);
            }
        }
        const categoria = this.categoriaRepository.create(createCategoriaDto);
        return this.categoriaRepository.save(categoria);
    }
    async findAll() {
        return this.categoriaRepository.find();
    }
    async findOne(id) {
        const categoria = await this.categoriaRepository.findOne({
            where: { id },
            relations: ['categoriaPadre', 'subcategorias'],
        });
        if (!categoria) {
            throw new common_1.NotFoundException(`No se encontró una categoría con el ID ${id}`);
        }
        return categoria;
    }
    async findCategoriasPrincipales() {
        return this.categoriaRepository.findCategoriasPrincipales();
    }
    async findSubcategorias(categoriaId) {
        return this.categoriaRepository.findSubcategorias(categoriaId);
    }
    async findWithJerarquia() {
        return this.categoriaRepository.findWithJerarquia();
    }
    async update(id, updateCategoriaDto) {
        const categoria = await this.findOne(id);
        if (updateCategoriaDto.categoriaPadreId &&
            updateCategoriaDto.categoriaPadreId === id) {
            throw new common_1.BadRequestException('Una categoría no puede ser su propia categoría padre');
        }
        if (updateCategoriaDto.categoriaPadreId) {
            const categoriaPadre = await this.categoriaRepository.findOne({
                where: { id: updateCategoriaDto.categoriaPadreId },
            });
            if (!categoriaPadre) {
                throw new common_1.NotFoundException(`No se encontró la categoría padre con ID ${updateCategoriaDto.categoriaPadreId}`);
            }
        }
        this.categoriaRepository.merge(categoria, updateCategoriaDto);
        return this.categoriaRepository.save(categoria);
    }
    async remove(id) {
        const categoria = await this.findOne(id);
        if (categoria.subcategorias && categoria.subcategorias.length > 0) {
            throw new common_1.BadRequestException('No se puede eliminar una categoría que tiene subcategorías');
        }
        await this.categoriaRepository.remove(categoria);
    }
};
exports.CategoriaService = CategoriaService;
exports.CategoriaService = CategoriaService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [categoria_repository_1.CategoriaRepository])
], CategoriaService);
//# sourceMappingURL=categoria.service.js.map