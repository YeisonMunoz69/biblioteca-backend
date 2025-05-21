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
let PrestamoService = class PrestamoService {
    constructor(prestamoRepository, ejemplarRepository) {
        this.prestamoRepository = prestamoRepository;
        this.ejemplarRepository = ejemplarRepository;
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
        return this.prestamoRepository.save(prestamo);
    }
    async findAll() {
        return this.prestamoRepository.find({
            relations: ['usuario', 'ejemplar', 'ejemplar.libro'],
        });
    }
    async findOne(id) {
        const prestamo = await this.prestamoRepository.findWithRelaciones(id);
        if (!prestamo) {
            throw new common_1.NotFoundException(`No se encontró un préstamo con el ID ${id}`);
        }
        return prestamo;
    }
    async findByUsuario(usuarioId) {
        return this.prestamoRepository.findByUsuario(usuarioId);
    }
    async findByEjemplar(ejemplarId) {
        return this.prestamoRepository.findByEjemplar(ejemplarId);
    }
    async findPrestamosActivos() {
        return this.prestamoRepository.findPrestamosActivos();
    }
    async findPrestamosAtrasados() {
        return this.prestamoRepository.findPrestamosAtrasados();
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
        return this.prestamoRepository.save(prestamo);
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
        return this.prestamoRepository.save(prestamo);
    }
    async remove(id) {
        const prestamo = await this.findOne(id);
        await this.prestamoRepository.remove(prestamo);
    }
    async findPrestamosActivosByUsuario(usuarioId) {
        return this.prestamoRepository.findPrestamosActivosByUsuario(usuarioId);
    }
    async findPrestamosAtrasadosByUsuario(usuarioId) {
        return this.prestamoRepository.findPrestamosAtrasadosByUsuario(usuarioId);
    }
};
exports.PrestamoService = PrestamoService;
exports.PrestamoService = PrestamoService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prestamo_repository_1.PrestamoRepository,
        ejemplar_repository_1.EjemplarRepository])
], PrestamoService);
//# sourceMappingURL=prestamo.service.js.map