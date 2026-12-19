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
exports.PrestamoService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("typeorm");
const prestamo_repository_1 = require("./repositories/prestamo.repository");
const event_bus_service_1 = require("../../common/events/event-bus.service");
const prestamo_read_model_1 = require("./read-models/prestamo.read-model");
let PrestamoService = class PrestamoService {
    constructor(prestamoRepository, prestamoReadModel, eventBus) {
        this.prestamoRepository = prestamoRepository;
        this.prestamoReadModel = prestamoReadModel;
        this.eventBus = eventBus;
    }
    async buscarEnOracle(id) {
        const prestamo = await this.prestamoRepository.findOneBy({ id });
        if (!prestamo) {
            throw new common_1.NotFoundException(`No se encontró un préstamo con el ID ${id}`);
        }
        return prestamo;
    }
    async publicarCambio(id, name) {
        const prestamo = await this.buscarEnOracle(id);
        const { usuarioId, ejemplarId } = prestamo;
        await this.eventBus.publish({
            name,
            data: { id, usuarioId, ejemplarId },
            timestamp: new Date(),
            aggregateId: id,
        });
        return prestamo;
    }
    async create(dto) {
        const prestamo = this.prestamoRepository.create({
            usuarioId: dto.usuarioId,
            ejemplarId: dto.ejemplarId,
            fechaPrestamo: dto.fechaPrestamo
                ? new Date(dto.fechaPrestamo)
                : new Date(),
            estado: 'activo',
        });
        try {
            const { id } = await this.prestamoRepository.save(prestamo);
            return this.publicarCambio(id, 'prestamo.created');
        }
        catch (error) {
            const numero = error.driverError?.errorNum ?? error.errorNum;
            if (numero === 20001) {
                throw new common_1.ConflictException('El ejemplar no está disponible');
            }
            if (numero === 20002) {
                throw new common_1.ConflictException('El usuario alcanzó su límite de préstamos');
            }
            if (numero === 1403 || numero === 2291) {
                throw new common_1.NotFoundException('No se encontró el usuario o el ejemplar');
            }
            throw error;
        }
    }
    async findAll() {
        try {
            const prestamosMongoDb = await this.prestamoReadModel.findAll();
            if (prestamosMongoDb && prestamosMongoDb.length > 0) {
                return prestamosMongoDb;
            }
        }
        catch (error) {
            console.error('Error al leer de MongoDB, fallback a Oracle:', error);
        }
        return this.prestamoRepository.find({
            relations: ['usuario', 'ejemplar', 'ejemplar.libro'],
        });
    }
    async findOne(id) {
        try {
            const prestamoMongoDb = await this.prestamoReadModel.findOne(id);
            if (prestamoMongoDb) {
                return prestamoMongoDb;
            }
        }
        catch (error) {
            console.error('Error al leer de MongoDB, fallback a Oracle:', error);
        }
        const prestamo = await this.prestamoRepository.findWithRelaciones(id);
        if (!prestamo) {
            throw new common_1.NotFoundException(`No se encontró un préstamo con el ID ${id}`);
        }
        return prestamo;
    }
    async findByUsuario(usuarioId) {
        try {
            const prestamosMongoDb = await this.prestamoReadModel.findByUsuario(usuarioId);
            if (prestamosMongoDb && prestamosMongoDb.length > 0) {
                return prestamosMongoDb;
            }
        }
        catch (error) {
            console.error('Error al leer de MongoDB, fallback a Oracle:', error);
        }
        return this.prestamoRepository.findByUsuario(usuarioId);
    }
    async findByEjemplar(ejemplarId) {
        try {
            const prestamosMongoDb = await this.prestamoReadModel.findByEjemplar(ejemplarId);
            if (prestamosMongoDb && prestamosMongoDb.length > 0) {
                return prestamosMongoDb;
            }
        }
        catch (error) {
            console.error('Error al leer de MongoDB, fallback a Oracle:', error);
        }
        return this.prestamoRepository.findByEjemplar(ejemplarId);
    }
    async findPrestamosActivos() {
        try {
            const prestamosMongoDb = await this.prestamoReadModel.findPrestamosActivos();
            if (prestamosMongoDb && prestamosMongoDb.length > 0) {
                return prestamosMongoDb;
            }
        }
        catch (error) {
            console.error('Error al leer de MongoDB, fallback a Oracle:', error);
        }
        return this.prestamoRepository.findPrestamosActivos();
    }
    async findPrestamosAtrasados() {
        try {
            const prestamosMongoDb = await this.prestamoReadModel.findPrestamosAtrasados();
            if (prestamosMongoDb && prestamosMongoDb.length > 0) {
                return prestamosMongoDb;
            }
        }
        catch (error) {
            console.error('Error al leer de MongoDB, fallback a Oracle:', error);
        }
        return this.prestamoRepository.findPrestamosAtrasados();
    }
    async findPrestamosActivosByUsuario(usuarioId) {
        try {
            const prestamosMongoDb = await this.prestamoReadModel.findPrestamosActivosByUsuario(usuarioId);
            if (prestamosMongoDb && prestamosMongoDb.length > 0) {
                return prestamosMongoDb;
            }
        }
        catch (error) {
            console.error('Error al leer de MongoDB, fallback a Oracle:', error);
        }
        return this.prestamoRepository.findPrestamosActivosByUsuario(usuarioId);
    }
    async findPrestamosAtrasadosByUsuario(usuarioId) {
        try {
            const prestamosMongoDb = await this.prestamoReadModel.findPrestamosAtrasadosByUsuario(usuarioId);
            if (prestamosMongoDb && prestamosMongoDb.length > 0) {
                return prestamosMongoDb;
            }
        }
        catch (error) {
            console.error('Error al leer de MongoDB, fallback a Oracle:', error);
        }
        return this.prestamoRepository.findPrestamosAtrasadosByUsuario(usuarioId);
    }
    async update(id, dto) {
        const actual = await this.buscarEnOracle(id);
        if ((dto.usuarioId !== undefined && dto.usuarioId !== actual.usuarioId) ||
            (dto.ejemplarId !== undefined && dto.ejemplarId !== actual.ejemplarId)) {
            throw new common_1.BadRequestException('El usuario y el ejemplar pertenecen al préstamo original');
        }
        if (dto.estado === 'devuelto' || dto.fechaDevolucionReal != null) {
            if (dto.fechaPrestamo ||
                dto.fechaDevolucionPrevista ||
                (dto.estado && dto.estado !== 'devuelto')) {
                throw new common_1.BadRequestException('Registra la devolución por separado');
            }
            return this.devolverPrestamo(id, {
                fechaDevolucionReal: dto.fechaDevolucionReal,
            });
        }
        const cambios = {};
        if (dto.fechaPrestamo)
            cambios.fechaPrestamo = new Date(dto.fechaPrestamo);
        if (dto.fechaDevolucionPrevista) {
            cambios.fechaDevolucionPrevista = new Date(dto.fechaDevolucionPrevista);
        }
        if (dto.estado)
            cambios.estado = dto.estado;
        if (!Object.keys(cambios).length)
            return actual;
        await this.modificarAbierto(id, cambios);
        return this.publicarCambio(id, 'prestamo.updated');
    }
    async modificarAbierto(id, cambios) {
        const resultado = await this.prestamoRepository.update({ id, fechaDevolucionReal: (0, typeorm_1.IsNull)(), estado: (0, typeorm_1.In)(['activo', 'atrasado']) }, cambios);
        if (resultado.affected === 0) {
            await this.buscarEnOracle(id);
            throw new common_1.BadRequestException('Este préstamo ya ha sido devuelto');
        }
    }
    async devolverPrestamo(id, dto) {
        const fecha = dto.fechaDevolucionReal
            ? new Date(dto.fechaDevolucionReal)
            : new Date();
        if (Number.isNaN(fecha.getTime())) {
            throw new common_1.BadRequestException('Formato de fecha inválido para fechaDevolucionReal');
        }
        await this.modificarAbierto(id, { fechaDevolucionReal: fecha });
        return this.publicarCambio(id, 'prestamo.devuelto');
    }
    async remove(id) {
        const prestamo = await this.buscarEnOracle(id);
        if (prestamo.estado !== 'devuelto') {
            throw new common_1.ConflictException('Devuelve el ejemplar antes de eliminar el préstamo');
        }
        const { usuarioId, ejemplarId } = prestamo;
        await this.prestamoRepository.remove(prestamo);
        await this.eventBus.publish({
            name: 'prestamo.deleted',
            data: { id, usuarioId, ejemplarId },
            timestamp: new Date(),
            aggregateId: id,
        });
    }
    async findPrestamosPorVencer(diasMargen) {
        try {
            return await this.prestamoReadModel.findPrestamosPorVencer(diasMargen);
        }
        catch (error) {
            console.error('Error al leer de MongoDB, fallback a Oracle:', error);
            const hoy = new Date();
            const fechaLimite = new Date();
            fechaLimite.setDate(hoy.getDate() + diasMargen);
            return this.prestamoRepository
                .createQueryBuilder('prestamo')
                .where('prestamo.estado = :estado', { estado: 'activo' })
                .andWhere('prestamo.fechaDevolucionPrevista >= :hoy', { hoy })
                .andWhere('prestamo.fechaDevolucionPrevista <= :fechaLimite', {
                fechaLimite,
            })
                .leftJoinAndSelect('prestamo.usuario', 'usuario')
                .leftJoinAndSelect('prestamo.ejemplar', 'ejemplar')
                .leftJoinAndSelect('ejemplar.libro', 'libro')
                .orderBy('prestamo.fechaDevolucionPrevista', 'ASC')
                .getMany();
        }
    }
    async findPrestamosPorLibro(libroId) {
        try {
            return await this.prestamoReadModel.findPrestamosPorLibro(libroId);
        }
        catch (error) {
            console.error('Error al leer de MongoDB, fallback a Oracle:', error);
            return this.prestamoRepository
                .createQueryBuilder('prestamo')
                .leftJoinAndSelect('prestamo.ejemplar', 'ejemplar')
                .leftJoinAndSelect('ejemplar.libro', 'libro')
                .leftJoinAndSelect('prestamo.usuario', 'usuario')
                .where('libro.id = :libroId', { libroId })
                .orderBy('prestamo.fechaPrestamo', 'DESC')
                .getMany();
        }
    }
    async calcularEstadisticasPrestamos() {
        try {
            return await this.prestamoReadModel.calcularEstadisticasPrestamos();
        }
        catch (error) {
            console.error('Error al calcular estadísticas desde MongoDB:', error);
            const totalPrestamos = await this.prestamoRepository.count();
            const prestamosActivos = await this.prestamoRepository.count({
                where: { estado: 'activo' },
            });
            const prestamosAtrasados = await this.prestamoRepository.count({
                where: { estado: 'atrasado' },
            });
            const prestamosDevueltos = await this.prestamoRepository.count({
                where: { estado: 'devuelto' },
            });
            return {
                totalPrestamos,
                prestamosActivos,
                prestamosAtrasados,
                prestamosDevueltos,
            };
        }
    }
};
exports.PrestamoService = PrestamoService;
exports.PrestamoService = PrestamoService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prestamo_repository_1.PrestamoRepository,
        prestamo_read_model_1.PrestamoReadModel,
        event_bus_service_1.EventBusService])
], PrestamoService);
//# sourceMappingURL=prestamo.service.js.map