import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { EventBusService } from '../../../common/events/event-bus.service';
import { HistorialPrestamoRepository } from '../repositories/historial-prestamo.repository';
import { HistorialPrestamoDocument } from '../schemas/historial-prestamo.schema';
import { PrestamoRepository } from '../../prestamos/repositories/prestamo.repository';
import { UsuarioRepository } from '../../usuarios/repositories/usuario.repository';
import { EjemplarRepository } from '../../ejemplares/repositories/ejemplar.repository';
import { DateUtils } from '../../../common/utils/date.utils';

@Injectable()
export class HistorialPrestamoSyncService implements OnModuleInit {
  constructor(
    private readonly eventBus: EventBusService,
    private readonly historialRepository: HistorialPrestamoRepository,
    private readonly prestamoRepository: PrestamoRepository,
    private readonly usuarioRepository: UsuarioRepository,
    private readonly ejemplarRepository: EjemplarRepository,
    @InjectModel(HistorialPrestamoDocument.name)
    private historialModel: Model<HistorialPrestamoDocument>,
  ) {}

  onModuleInit() {
    // Suscribirse a eventos de historial
    this.eventBus.subscribe('historial.created', (data) =>
      this.handleHistorialCreated(data),
    );

    // Oracle inserta el historial como parte de la modificación del préstamo.
    for (const evento of ['prestamo.devuelto', 'prestamo.updated']) {
      this.eventBus.subscribe(evento, async ({ id }) => {
        const cambios = await this.historialRepository.findByPrestamo(id);
        for (const cambio of cambios) await this.syncHistorial(cambio);
      });
    }

    // Iniciar sincronización completa
    this.syncAll();
  }

  async syncAll() {
    try {
      console.log(
        'Iniciando sincronización completa de historial de préstamos...',
      );

      // Obtener todos los registros de historial de Oracle
      const historiales = await this.historialRepository.find({
        relations: ['prestamo'],
      });

      // Sincronizar cada registro de historial
      for (const historial of historiales) {
        await this.syncHistorial(historial);
      }

      console.log(
        `Sincronización completa: ${historiales.length} registros de historial`,
      );
    } catch (error) {
      console.error(
        'Error en sincronización completa de historial de préstamos:',
        error,
      );
    }
  }

  async syncHistorial(historial: any) {
    try {
      if (!historial) return false;

      // Cargar relaciones si no están presentes
      if (!historial.prestamo) {
        historial = await this.historialRepository.findOne({
          where: { id: historial.id },
          relations: ['prestamo'],
        });
        if (!historial) return false;
      }

      // Obtener datos del usuario
      const usuario = await this.usuarioRepository.findOne({
        where: { id: historial.usuarioId },
      });

      // Obtener datos del ejemplar y su libro
      const ejemplar = await this.ejemplarRepository.findOne({
        where: { id: historial.ejemplarId },
        relations: ['libro'],
      });

      // Determinar el tipo de transacción basado en los estados
      let tipoTransaccion = 'cambio_estado';

      if (
        historial.estadoAnterior === '' &&
        historial.estadoNuevo === 'activo'
      ) {
        tipoTransaccion = 'prestamo';
      } else if (
        historial.estadoAnterior === 'activo' &&
        historial.estadoNuevo === 'devuelto'
      ) {
        tipoTransaccion = 'devolucion';
      } else if (
        historial.estadoAnterior === 'activo' &&
        historial.estadoNuevo === 'activo'
      ) {
        tipoTransaccion = 'renovacion';
      }

      // Calcular metadatos adicionales
      const metadatos = {
        diasPrestamo: 0,
        enTiempo: true,
        diasRetraso: 0,
      };

      if (tipoTransaccion === 'devolucion' && historial.prestamo) {
        // Calcular días de préstamo
        const fechaPrestamo = DateUtils.toValidDate(
          historial.prestamo.fechaPrestamo,
        );
        const fechaDevolucion = DateUtils.toValidDate(
          historial.prestamo.fechaDevolucionReal,
        );

        if (fechaPrestamo && fechaDevolucion) {
          const tiempoPrestamo =
            fechaDevolucion.getTime() - fechaPrestamo.getTime();
          metadatos.diasPrestamo = Math.round(
            tiempoPrestamo / (1000 * 3600 * 24),
          );

          // Verificar si se devolvió a tiempo
          const fechaDevolucionPrevista = DateUtils.toValidDate(
            historial.prestamo.fechaDevolucionPrevista,
          );

          if (fechaDevolucionPrevista) {
            if (fechaDevolucion > fechaDevolucionPrevista) {
              metadatos.enTiempo = false;
              const tiempoRetraso =
                fechaDevolucion.getTime() - fechaDevolucionPrevista.getTime();
              metadatos.diasRetraso = Math.round(
                tiempoRetraso / (1000 * 3600 * 24),
              );
            }
          }
        }
      }

      // Crear o actualizar documento en MongoDB
      await this.historialModel.findOneAndUpdate(
        { id: historial.id },
        {
          id: historial.id,
          prestamoId: historial.prestamoId,
          usuarioId: historial.usuarioId,
          ejemplarId: historial.ejemplarId,
          estadoAnterior: historial.estadoAnterior,
          estadoNuevo: historial.estadoNuevo,
          fechaCambio: historial.fechaCambio,
          usuarioDb: historial.usuarioDb,
          prestamo: historial.prestamo
            ? {
                id: historial.prestamo.id,
                fechaPrestamo: historial.prestamo.fechaPrestamo,
                fechaDevolucionPrevista:
                  historial.prestamo.fechaDevolucionPrevista,
                fechaDevolucionReal: historial.prestamo.fechaDevolucionReal,
                estado: historial.prestamo.estado,
              }
            : null,
          usuario: usuario
            ? {
                id: usuario.id,
                nombre: usuario.nombre,
                apellido: usuario.apellido,
                email: usuario.email,
                tipoUsuario: usuario.tipoUsuario,
              }
            : null,
          ejemplar: ejemplar
            ? {
                id: ejemplar.id,
                estado: ejemplar.estado,
                libro: ejemplar.libro
                  ? {
                      id: ejemplar.libro.id,
                      titulo: ejemplar.libro.titulo,
                      isbn: ejemplar.libro.isbn,
                    }
                  : null,
              }
            : null,
          tipoTransaccion,
          metadatos,
        },
        { upsert: true, new: true },
      );

      return true;
    } catch (error) {
      console.error(
        `Error sincronizando historial ID ${historial?.id}:`,
        error,
      );
      return false;
    }
  }

  // Handlers para eventos

  async handleHistorialCreated(data: any) {
    const historial = await this.historialRepository.findOne({
      where: { id: data.id },
      relations: ['prestamo'],
    });
    if (historial) {
      await this.syncHistorial(historial);
    }
  }
}
