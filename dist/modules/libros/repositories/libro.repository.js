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
exports.LibroRepository = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("typeorm");
const libro_entity_1 = require("../entities/libro.entity");
let LibroRepository = class LibroRepository extends typeorm_1.Repository {
    constructor(dataSource) {
        super(libro_entity_1.Libro, dataSource.createEntityManager());
        this.dataSource = dataSource;
    }
    async findByTitulo(titulo) {
        return this.createQueryBuilder('libro')
            .where('LOWER(libro.titulo) LIKE LOWER(:titulo)', {
            titulo: `%${titulo}%`,
        })
            .getMany();
    }
    async findByISBN(isbn) {
        return this.findOne({
            where: { isbn: isbn },
        });
    }
    async findByIdioma(idioma) {
        return this.createQueryBuilder('libro')
            .where('LOWER(libro.idioma) LIKE LOWER(:idioma)', {
            idioma: `%${idioma}%`,
        })
            .getMany();
    }
    async findByAutor(autorId) {
        return this.createQueryBuilder('libro')
            .innerJoin('libro.autores', 'autor')
            .where('autor.id = :autorId', { autorId })
            .getMany();
    }
    async findByCategoria(categoriaId) {
        return this.createQueryBuilder('libro')
            .innerJoin('libro.categorias', 'categoria')
            .leftJoinAndSelect('libro.editorial', 'editorial')
            .leftJoinAndSelect('libro.autores', 'autores')
            .leftJoinAndSelect('libro.categorias', 'categorias')
            .leftJoinAndSelect('libro.ejemplares', 'ejemplares')
            .where('categoria.id = :categoriaId', { categoriaId })
            .getMany();
    }
    async findByEditorial(editorialId) {
        return this.find({
            where: { editorialId: editorialId },
        });
    }
    async findWithRelaciones(id) {
        return this.findOne({
            where: { id },
            relations: ['editorial', 'autores', 'categorias', 'ejemplares'],
        });
    }
};
exports.LibroRepository = LibroRepository;
exports.LibroRepository = LibroRepository = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [typeorm_1.DataSource])
], LibroRepository);
//# sourceMappingURL=libro.repository.js.map