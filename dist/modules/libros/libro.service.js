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
exports.LibroService = void 0;
const common_1 = require("@nestjs/common");
const libro_repository_1 = require("./repositories/libro.repository");
const autor_entity_1 = require("./../autores/entities/autor.entity");
const categoria_entity_1 = require("./../categorias/entities/categoria.entity");
const typeorm_1 = require("typeorm");
let LibroService = class LibroService {
    constructor(libroRepository, dataSource) {
        this.libroRepository = libroRepository;
        this.dataSource = dataSource;
    }
    async create(createLibroDto) {
        const queryRunner = this.dataSource.createQueryRunner();
        await queryRunner.connect();
        await queryRunner.startTransaction();
        try {
            const libro = this.libroRepository.create({
                titulo: createLibroDto.titulo,
                isbn: createLibroDto.isbn,
                anioPublicacion: createLibroDto.anioPublicacion,
                editorialId: createLibroDto.editorialId,
                idioma: createLibroDto.idioma,
                descripcion: createLibroDto.descripcion,
            });
            const libroGuardado = await queryRunner.manager.save(libro);
            if (createLibroDto.autoresIds && createLibroDto.autoresIds.length > 0) {
                const autores = await queryRunner.manager.findBy(autor_entity_1.Autor, {
                    id: (0, typeorm_1.In)(createLibroDto.autoresIds),
                });
                libroGuardado.autores = autores;
            }
            if (createLibroDto.categoriasIds &&
                createLibroDto.categoriasIds.length > 0) {
                const categorias = await queryRunner.manager.findBy(categoria_entity_1.Categoria, {
                    id: (0, typeorm_1.In)(createLibroDto.categoriasIds),
                });
                libroGuardado.categorias = categorias;
            }
            await queryRunner.manager.save(libroGuardado);
            await queryRunner.commitTransaction();
            return libroGuardado;
        }
        catch (error) {
            await queryRunner.rollbackTransaction();
            throw error;
        }
        finally {
            await queryRunner.release();
        }
    }
    async findAll() {
        return this.libroRepository.find({
            relations: ['editorial', 'autores', 'categorias'],
        });
    }
    async findOne(id) {
        const libro = await this.libroRepository.findWithRelaciones(id);
        if (!libro) {
            throw new common_1.NotFoundException(`No se encontró un libro con el ID ${id}`);
        }
        return libro;
    }
    async findByTitulo(titulo) {
        return this.libroRepository.findByTitulo(titulo);
    }
    async findByISBN(isbn) {
        const libro = await this.libroRepository.findByISBN(isbn);
        if (!libro) {
            throw new common_1.NotFoundException(`No se encontró un libro con el ISBN ${isbn}`);
        }
        return libro;
    }
    async findByIdioma(idioma) {
        return this.libroRepository.findByIdioma(idioma);
    }
    async findByAutor(autorId) {
        return this.libroRepository.findByAutor(autorId);
    }
    async findByCategoria(categoriaId) {
        return this.libroRepository.findByCategoria(categoriaId);
    }
    async update(id, updateLibroDto) {
        const queryRunner = this.dataSource.createQueryRunner();
        await queryRunner.connect();
        await queryRunner.startTransaction();
        try {
            const libro = await this.findOne(id);
            if (updateLibroDto.titulo !== undefined)
                libro.titulo = updateLibroDto.titulo;
            if (updateLibroDto.isbn !== undefined)
                libro.isbn = updateLibroDto.isbn;
            if (updateLibroDto.anioPublicacion !== undefined)
                libro.anioPublicacion = updateLibroDto.anioPublicacion;
            if (updateLibroDto.editorialId !== undefined)
                libro.editorialId = updateLibroDto.editorialId;
            if (updateLibroDto.idioma !== undefined)
                libro.idioma = updateLibroDto.idioma;
            if (updateLibroDto.descripcion !== undefined)
                libro.descripcion = updateLibroDto.descripcion;
            await queryRunner.manager.save(libro);
            if (updateLibroDto.autoresIds) {
                const autores = await queryRunner.manager.findBy(autor_entity_1.Autor, {
                    id: (0, typeorm_1.In)(updateLibroDto.autoresIds),
                });
                libro.autores = autores;
                await queryRunner.manager.save(libro);
            }
            if (updateLibroDto.categoriasIds) {
                const categorias = await queryRunner.manager.findBy(categoria_entity_1.Categoria, {
                    id: (0, typeorm_1.In)(updateLibroDto.categoriasIds),
                });
                libro.categorias = categorias;
                await queryRunner.manager.save(libro);
            }
            await queryRunner.commitTransaction();
            return libro;
        }
        catch (error) {
            await queryRunner.rollbackTransaction();
            throw error;
        }
        finally {
            await queryRunner.release();
        }
    }
    async remove(id) {
        const libro = await this.findOne(id);
        await this.libroRepository.remove(libro);
    }
};
exports.LibroService = LibroService;
exports.LibroService = LibroService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [libro_repository_1.LibroRepository,
        typeorm_1.DataSource])
], LibroService);
//# sourceMappingURL=libro.service.js.map