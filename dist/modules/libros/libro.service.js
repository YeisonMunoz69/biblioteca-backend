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
const event_bus_service_1 = require("../../common/events/event-bus.service");
const libro_read_model_1 = require("./read-models/libro.read-model");
const typeorm_1 = require("typeorm");
const autor_entity_1 = require("../autores/entities/autor.entity");
const categoria_entity_1 = require("../categorias/entities/categoria.entity");
let LibroService = class LibroService {
    constructor(libroRepository, libroReadModel, dataSource, eventBus) {
        this.libroRepository = libroRepository;
        this.libroReadModel = libroReadModel;
        this.dataSource = dataSource;
        this.eventBus = eventBus;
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
            await this.eventBus.publish({
                name: 'libro.created',
                data: { id: libroGuardado.id },
                timestamp: new Date(),
                aggregateId: libroGuardado.id,
            });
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
        try {
            const librosMongoDb = await this.libroReadModel.findAll();
            if (librosMongoDb && librosMongoDb.length > 0) {
                return librosMongoDb;
            }
        }
        catch (error) {
            console.error('Error al leer de MongoDB, fallback a Oracle:', error);
        }
        return this.libroRepository.find({
            relations: ['editorial', 'autores', 'categorias'],
        });
    }
    async findOne(id) {
        try {
            const libroMongoDb = await this.libroReadModel.findOne(id);
            if (libroMongoDb) {
                return libroMongoDb;
            }
        }
        catch (error) {
            console.error('Error al leer de MongoDB, fallback a Oracle:', error);
        }
        const libro = await this.libroRepository.findWithRelaciones(id);
        if (!libro) {
            throw new common_1.NotFoundException(`No se encontró un libro con el ID ${id}`);
        }
        return libro;
    }
    async findByTitulo(titulo) {
        try {
            const librosMongoDb = await this.libroReadModel.findByTitulo(titulo);
            if (librosMongoDb && librosMongoDb.length > 0) {
                return librosMongoDb;
            }
        }
        catch (error) {
            console.error('Error al leer de MongoDB, fallback a Oracle:', error);
        }
        return this.libroRepository.findByTitulo(titulo);
    }
    async findByISBN(isbn) {
        try {
            const libroMongoDb = await this.libroReadModel.findByISBN(isbn);
            if (libroMongoDb) {
                return libroMongoDb;
            }
        }
        catch (error) {
            console.error('Error al leer de MongoDB, fallback a Oracle:', error);
        }
        const libro = await this.libroRepository.findByISBN(isbn);
        if (!libro) {
            throw new common_1.NotFoundException(`No se encontró un libro con el ISBN ${isbn}`);
        }
        return libro;
    }
    async findByIdioma(idioma) {
        try {
            const librosMongoDb = await this.libroReadModel.findByIdioma(idioma);
            if (librosMongoDb && librosMongoDb.length > 0) {
                return librosMongoDb;
            }
        }
        catch (error) {
            console.error('Error al leer de MongoDB, fallback a Oracle:', error);
        }
        return this.libroRepository.findByIdioma(idioma);
    }
    async findByAutor(autorId) {
        try {
            const librosMongoDb = await this.libroReadModel.findByAutor(autorId);
            if (librosMongoDb && librosMongoDb.length > 0) {
                return librosMongoDb;
            }
        }
        catch (error) {
            console.error('Error al leer de MongoDB, fallback a Oracle:', error);
        }
        return this.libroRepository.findByAutor(autorId);
    }
    async findByCategoria(categoriaId) {
        try {
            const librosMongoDb = await this.libroReadModel.findByCategoria(categoriaId);
            if (librosMongoDb && librosMongoDb.length > 0) {
                return librosMongoDb;
            }
        }
        catch (error) {
            console.error('Error al leer de MongoDB, fallback a Oracle:', error);
        }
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
            await this.eventBus.publish({
                name: 'libro.updated',
                data: { id: libro.id },
                timestamp: new Date(),
                aggregateId: libro.id,
            });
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
        await this.eventBus.publish({
            name: 'libro.deleted',
            data: { id },
            timestamp: new Date(),
            aggregateId: id,
        });
    }
    async findLibrosConEjemplaresDisponibles() {
        try {
            return this.libroReadModel.findLibrosConEjemplaresDisponibles();
        }
        catch (error) {
            console.error('Error al leer de MongoDB, fallback a Oracle:', error);
            return this.libroRepository
                .createQueryBuilder('libro')
                .innerJoin('libro.ejemplares', 'ejemplar')
                .where('ejemplar.estado = :estado', { estado: 'disponible' })
                .leftJoinAndSelect('libro.editorial', 'editorial')
                .leftJoinAndSelect('libro.autores', 'autores')
                .leftJoinAndSelect('libro.categorias', 'categorias')
                .getMany();
        }
    }
    async findLibrosPopulares() {
        try {
            return this.libroReadModel.findLibrosPopulares();
        }
        catch (error) {
            console.error('Error al leer de MongoDB:', error);
            return [];
        }
    }
    async searchLibros(query) {
        try {
            return this.libroReadModel.search(query);
        }
        catch (error) {
            console.error('Error al leer de MongoDB, fallback a Oracle:', error);
            return this.libroRepository
                .createQueryBuilder('libro')
                .where('LOWER(libro.titulo) LIKE LOWER(:query)', {
                query: `%${query}%`,
            })
                .orWhere('LOWER(libro.descripcion) LIKE LOWER(:query)', {
                query: `%${query}%`,
            })
                .leftJoinAndSelect('libro.editorial', 'editorial')
                .leftJoinAndSelect('libro.autores', 'autores')
                .leftJoinAndSelect('libro.categorias', 'categorias')
                .limit(20)
                .getMany();
        }
    }
};
exports.LibroService = LibroService;
exports.LibroService = LibroService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [libro_repository_1.LibroRepository,
        libro_read_model_1.LibroReadModel,
        typeorm_1.DataSource,
        event_bus_service_1.EventBusService])
], LibroService);
//# sourceMappingURL=libro.service.js.map