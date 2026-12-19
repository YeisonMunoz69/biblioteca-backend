// src/modules/prestamos/sync/prestamo.sync.service.ts
import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { EventBusService } from '../../../common/events/event-bus.service';
import { PrestamoRepository } from '../repositories/prestamo.repository';
import { PrestamoDocument } from '../schemas/prestamo.schema';
import { UsuarioRepository } from '../../usuarios/repositories/usuario.repository';
import { EjemplarRepository } from '../../ejemplares/repositories/ejemplar.repository';
import { HistorialPrestamoRepository } from '../../historial-prestamos/repositories/historial-prestamo.repository';
import { DateUtils } from '../../../common/utils/date.utils';

@Injectable()
export class PrestamoSyncService implements OnModuleInit {
  constructor(
    private readonly eventBus: EventBusService,
    private readonly prestamoRepository: PrestamoRepository,
    private readonly usuarioRepository: UsuarioRepository,
    private readonly ejemplarRepository: EjemplarRepository,
    private readonly historialRepository: HistorialPrestamoRepository,
    @InjectModel(PrestamoDocument.name)
    private prestamoModel: Model<PrestamoDocument>,
  ) {}

  onModuleInit() {
    // Suscribirse a eventos de préstamo
    this.eventBus.subscribe('prestamo.created', (data) =>
      this.handlePrestamoCreated(data),
    );
    this.eventBus.subscribe('prestamo.updated', (data) =>
      this.handlePrestamoUpdated(data),
    );
    this.eventBus.subscribe('prestamo.devuelto', (data) =>
      this.handlePrestamoDevuelto(data),
    );

    this.eventBus.subscribe('prestamo.deleted', async ({ id }) => {
      await this.prestamoModel.deleteOne({ id });
    });

    // Suscribirse a eventos relacionados
    this.eventBus.subscribe('historial.created', (data) =>
      this.handleHistorialCreated(data),
    );

    // Iniciar sincronización completa
    this.syncAll();
  }

  async syncAll() {
    try {
      console.log('Iniciando sincronización completa de préstamos...');

      // Obtener todos los préstamos de Oracle
      const prestamos = await this.prestamoRepository.find({
        relations: [
          'usuario',
          'ejemplar',
          'ejemplar.libro',
          'ejemplar.libro.autores',
          'ejemplar.ubicacion',
        ],
      });

      // Sincronizar cada préstamo
      for (const prestamo of prestamos) {
        await this.syncPrestamo(prestamo);
      }

      console.log(`Sincronización completa: ${prestamos.length} préstamos`);
    } catch (error) {
      console.error('Error en sincronización completa de préstamos:', error);
    }
  }

  async syncPrestamo(prestamo: any) {
    try {
      if (!prestamo) return false;

      // Cargar relaciones si no están presentes
      if (!prestamo.usuario || !prestamo.ejemplar) {
        prestamo = await this.prestamoRepository.findWithRelaciones(
          prestamo.id,
        );
        if (!prestamo) return false;
      }

      const fechaPrestamo = DateUtils.toValidDate(prestamo.fechaPrestamo);
      const fechaDevolucionPrevista = DateUtils.toValidDate(
        prestamo.fechaDevolucionPrevista,
      );
      const fechaDevolucionReal = DateUtils.toValidDate(
        prestamo.fechaDevolucionReal,
      );

      // Crear el documento de MongoDB con fechas validadas
      await this.prestamoModel.findOneAndUpdate(
        { id: prestamo.id },
        {
          // ... otros campos ...
          fechaPrestamo: fechaPrestamo,
          fechaDevolucionPrevista: fechaDevolucionPrevista,
          fechaDevolucionReal: fechaDevolucionReal,
          // ... resto de campos ...
        },
        { upsert: true, new: true },
      );

      // Obtener historiales del préstamo
      const historiales = await this.historialRepository.findByPrestamo(
        prestamo.id,
      );

      // Calcular días de retraso si aplica
      let diasRetraso = 0;
      if (prestamo.estado === 'atrasado') {
        const hoy = new Date();
        const fechaDevolucion = new Date(prestamo.fechaDevolucionPrevista);
        const diferencia = hoy.getTime() - fechaDevolucion.getTime();
        diasRetraso = Math.ceil(diferencia / (1000 * 3600 * 24));
      }

      // Crear documento para MongoDB
      const prestamoDoc = {
        id: prestamo.id,
        usuarioId: prestamo.usuarioId,
        ejemplarId: prestamo.ejemplarId,
        fechaPrestamo: prestamo.fechaPrestamo,
        fechaDevolucionPrevista: prestamo.fechaDevolucionPrevista,
        fechaDevolucionReal: prestamo.fechaDevolucionReal,
        estado: prestamo.estado,
        diasRetraso: diasRetraso,
        usuario: prestamo.usuario
          ? {
              id: prestamo.usuario.id,
              nombre: prestamo.usuario.nombre,
              apellido: prestamo.usuario.apellido,
              email: prestamo.usuario.email,
              tipoUsuario: prestamo.usuario.tipoUsuario,
            }
          : null,
        ejemplar: prestamo.ejemplar
          ? {
              id: prestamo.ejemplar.id,
              estado: prestamo.ejemplar.estado,
              libro: prestamo.ejemplar.libro
                ? {
                    id: prestamo.ejemplar.libro.id,
                    titulo: prestamo.ejemplar.libro.titulo,
                    isbn: prestamo.ejemplar.libro.isbn,
                    autores:
                      prestamo.ejemplar.libro.autores?.map((autor) => ({
                        id: autor.id,
                        nombre: autor.nombre,
                        apellido: autor.apellido,
                      })) || [],
                  }
                : null,
              ubicacion: prestamo.ejemplar.ubicacion
                ? {
                    id: prestamo.ejemplar.ubicacion.id,
                    edificio: prestamo.ejemplar.ubicacion.edificio,
                    piso: prestamo.ejemplar.ubicacion.piso,
                    seccion: prestamo.ejemplar.ubicacion.seccion,
                    estanteria: prestamo.ejemplar.ubicacion.estanteria,
                  }
                : null,
            }
          : null,
        notificacionEnviada: false, // Por defecto
        historiales:
          historiales?.map((historial) => ({
            id: historial.id,
            estadoAnterior: historial.estadoAnterior,
            estadoNuevo: historial.estadoNuevo,
            fechaCambio: historial.fechaCambio,
          })) || [],
      };

      // Guardar en MongoDB
      await this.prestamoModel.findOneAndUpdate(
        { id: prestamo.id },
        prestamoDoc,
        { upsert: true, new: true },
      );

      return true;
    } catch (error) {
      console.error(`Error sincronizando préstamo ID ${prestamo?.id}:`, error);
      return false;
    }
  }

  // Handlers para eventos

  async handlePrestamoCreated(data: any) {
    const prestamo = await this.prestamoRepository.findWithRelaciones(data.id);
    if (prestamo) {
      await this.syncPrestamo(prestamo);
    }
  }

  async handlePrestamoUpdated(data: any) {
    const prestamo = await this.prestamoRepository.findWithRelaciones(data.id);
    if (prestamo) {
      await this.syncPrestamo(prestamo);
    }
  }

  async handlePrestamoDevuelto(data: any) {
    const prestamo = await this.prestamoRepository.findWithRelaciones(data.id);
    if (prestamo) {
      await this.syncPrestamo(prestamo);
    }
  }

  async handleHistorialCreated(data: any) {
    // Cuando se crea un nuevo historial, actualizamos el préstamo correspondiente
    if (data.prestamoId) {
      const prestamo = await this.prestamoRepository.findWithRelaciones(
        data.prestamoId,
      );
      if (prestamo) {
        await this.syncPrestamo(prestamo);
      }
    }
  }
}
