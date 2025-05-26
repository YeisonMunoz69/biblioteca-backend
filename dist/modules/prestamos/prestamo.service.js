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
const prestamo_repository_1 = require("./repositories/prestamo.repository");
const ejemplar_repository_1 = require("./../ejemplares/repositories/ejemplar.repository");
const event_bus_service_1 = require("../../common/events/event-bus.service");
const prestamo_read_model_1 = require("./read-models/prestamo.read-model");
let PrestamoService = class PrestamoService {
    constructor(prestamoRepository, ejemplarRepository, prestamoReadModel, eventBus) {
        this.prestamoRepository = prestamoRepository;
        this.ejemplarRepository = ejemplarRepository;
        this.prestamoReadModel = prestamoReadModel;
        this.eventBus = eventBus;
    }
    async create(createPrestamoDto) {
        const prestamo = this.prestamoRepository.create({
            ...createPrestamoDto,
            estado: 'activo',
        });
        if (createPrestamoDto.fechaPrestamo) {
            try {
                const fecha = new Date(createPrestamoDto.fechaPrestamo);
                if (isNaN(fecha.getTime())) {
                    throw new Error('Fecha inválida');
                }
                prestamo.fechaPrestamo = fecha;
            }
            catch (error) {
                throw new common_1.BadRequestException('Formato de fecha inválido para fechaPrestamo');
            }
        }
        else {
            prestamo.fechaPrestamo = new Date();
        }
        if (createPrestamoDto.fechaDevolucionPrevista) {
            try {
                const fecha = new Date(createPrestamoDto.fechaDevolucionPrevista);
                if (isNaN(fecha.getTime())) {
                    throw new Error('Fecha inválida');
                }
                prestamo.fechaDevolucionPrevista = fecha;
            }
            catch (error) {
                throw new common_1.BadRequestException('Formato de fecha inválido para fechaDevolucionPrevista');
            }
        }
        const prestamoCreado = await this.prestamoRepository.save(prestamo);
        await this.eventBus.publish({
            name: 'prestamo.created',
            data: { id: prestamoCreado.id },
            timestamp: new Date(),
            aggregateId: prestamoCreado.id,
        });
        return prestamoCreado;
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
    async update(id, updatePrestamoDto) {
        const prestamo = await this.findOne(id);
        const dtoCopy = { ...updatePrestamoDto };
        if (dtoCopy.fechaPrestamo) {
            try {
                const fecha = new Date(dtoCopy.fechaPrestamo);
                if (isNaN(fecha.getTime())) {
                    throw new Error('Fecha inválida');
                }
                prestamo.fechaPrestamo = fecha;
                delete dtoCopy.fechaPrestamo;
            }
            catch (error) {
                throw new common_1.BadRequestException('Formato de fecha inválido para fechaPrestamo');
            }
        }
        if (dtoCopy.fechaDevolucionPrevista) {
            try {
                const fecha = new Date(dtoCopy.fechaDevolucionPrevista);
                if (isNaN(fecha.getTime())) {
                    throw new Error('Fecha inválida');
                }
                prestamo.fechaDevolucionPrevista = fecha;
                delete dtoCopy.fechaDevolucionPrevista;
            }
            catch (error) {
                throw new common_1.BadRequestException('Formato de fecha inválido para fechaDevolucionPrevista');
            }
        }
        if (dtoCopy.fechaDevolucionReal) {
            try {
                const fecha = new Date(dtoCopy.fechaDevolucionReal);
                if (isNaN(fecha.getTime())) {
                    throw new Error('Fecha inválida');
                }
                prestamo.fechaDevolucionReal = fecha;
                delete dtoCopy.fechaDevolucionReal;
            }
            catch (error) {
                throw new common_1.BadRequestException('Formato de fecha inválido para fechaDevolucionReal');
            }
        }
        this.prestamoRepository.merge(prestamo, dtoCopy);
        const prestamoActualizado = await this.prestamoRepository.save(prestamo);
        await this.eventBus.publish({
            name: 'prestamo.updated',
            data: { id: prestamoActualizado.id },
            timestamp: new Date(),
            aggregateId: prestamoActualizado.id,
        });
        return prestamoActualizado;
    }
    async devolverPrestamo(id, devolverPrestamoDto) {
        const prestamo = await this.findOne(id);
        if (prestamo.estado === 'devuelto') {
            throw new common_1.BadRequestException('Este préstamo ya ha sido devuelto');
        }
        if (devolverPrestamoDto.fechaDevolucionReal) {
            try {
                const fecha = new Date(devolverPrestamoDto.fechaDevolucionReal);
                if (isNaN(fecha.getTime())) {
                    throw new Error('Fecha inválida');
                }
                prestamo.fechaDevolucionReal = fecha;
            }
            catch (error) {
                throw new common_1.BadRequestException('Formato de fecha inválido para fechaDevolucionReal');
            }
        }
        else {
            prestamo.fechaDevolucionReal = new Date();
        }
        prestamo.estado = 'devuelto';
        const ejemplar = await this.ejemplarRepository.findOne({
            where: { id: prestamo.ejemplarId },
        });
        if (ejemplar) {
            ejemplar.estado = 'disponible';
            await this.ejemplarRepository.save(ejemplar);
        }
        else {
            throw new common_1.NotFoundException(`No se encontró el ejemplar con ID ${prestamo.ejemplarId}`);
        }
        const prestamoActualizado = await this.prestamoRepository.save(prestamo);
        await this.eventBus.publish({
            name: 'prestamo.devuelto',
            data: { id: prestamoActualizado.id },
            timestamp: new Date(),
            aggregateId: prestamoActualizado.id,
        });
        return prestamoActualizado;
    }
    async remove(id) {
        const prestamo = await this.findOne(id);
        await this.prestamoRepository.remove(prestamo);
        await this.eventBus.publish({
            name: 'prestamo.deleted',
            data: { id },
            timestamp: new Date(),
            aggregateId: id,
        });
    }
    async findPrestamosPorVencer(diasMargen) {
        try {
            return this.prestamoReadModel.findPrestamosPorVencer(diasMargen);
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
            return this.prestamoReadModel.findPrestamosPorLibro(libroId);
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
            return this.prestamoReadModel.calcularEstadisticasPrestamos();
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
        ejemplar_repository_1.EjemplarRepository,
        prestamo_read_model_1.PrestamoReadModel,
        event_bus_service_1.EventBusService])
], PrestamoService);
//# sourceMappingURL=prestamo.service.js.map