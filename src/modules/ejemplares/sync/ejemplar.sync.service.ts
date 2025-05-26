import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { EventBusService } from '../../../common/events/event-bus.service';
import { EjemplarRepository } from '../repositories/ejemplar.repository';
import { EjemplarDocument } from '../schemas/ejemplar.schema';
import { PrestamoRepository } from '../../prestamos/repositories/prestamo.repository';
import { DateUtils } from '../../../common/utils/date.utils';

@Injectable()
export class EjemplarSyncService implements OnModuleInit {
  constructor(
    private readonly eventBus: EventBusService,
    private readonly ejemplarRepository: EjemplarRepository,
    private readonly prestamoRepository: PrestamoRepository,
    @InjectModel(EjemplarDocument.name)
    private ejemplarModel: Model<EjemplarDocument>,
  ) {}

  onModuleInit() {
    // Suscribirse a eventos de ejemplar
    this.eventBus.subscribe('ejemplar.created', (data) =>
      this.handleEjemplarCreated(data),
    );
    this.eventBus.subscribe('ejemplar.updated', (data) =>
      this.handleEjemplarUpdated(data),
    );
    this.eventBus.subscribe('ejemplar.deleted', (data) =>
      this.handleEjemplarDeleted(data),
    );

    // Suscribirse a eventos de préstamo que afectan a ejemplares
    this.eventBus.subscribe('prestamo.created', (data) =>
      this.handlePrestamoCreated(data),
    );
    this.eventBus.subscribe('prestamo.devuelto', (data) =>
      this.handlePrestamoDevuelto(data),
    );

    // Iniciar sincronización completa
    this.syncAll();
  }

  async syncAll() {
    try {
      console.log('Iniciando sincronización completa de ejemplares...');

      // Obtener todos los ejemplares de Oracle
      const ejemplares = await this.ejemplarRepository.find({
        relations: ['libro', 'libro.autores', 'ubicacion'],
      });

      // Sincronizar cada ejemplar
      for (const ejemplar of ejemplares) {
        await this.syncEjemplar(ejemplar);
      }

      console.log(`Sincronización completa: ${ejemplares.length} ejemplares`);
    } catch (error) {
      console.error('Error en sincronización completa de ejemplares:', error);
    }
  }

  async syncEjemplar(ejemplar: any) {
    try {
      if (!ejemplar) return false;

      // Cargar relaciones si no están presentes
      if (!ejemplar.libro || !ejemplar.ubicacion) {
        ejemplar = await this.ejemplarRepository.findOne({
          where: { id: ejemplar.id },
          relations: ['libro', 'libro.autores', 'ubicacion'],
        });
        if (!ejemplar) return false;
      }

      // Obtener préstamo actual si está prestado
      let prestamoActual = null;
      let historialPrestamos = [];

      // Definir estadísticas antes de usarlas
      const estadisticas = {
        vecesPrestado: 0,
        tiempoPromedioDevolucion: 0,
        ultimoPrestamo: null,
        tiempoDisponibilidad: 0,
      };

      // Obtener historial de préstamos
      const prestamosHistorial = await this.prestamoRepository.find({
        where: { ejemplarId: ejemplar.id, estado: 'devuelto' },
        relations: ['usuario'],
        order: { fechaPrestamo: 'DESC' },
        take: 10, // Limitar a los últimos 10 préstamos
      });

      const fechaAdquisicion = DateUtils.toValidDate(ejemplar.fechaAdquisicion);

      // Ahora podemos usar prestamosHistorial después de su declaración
      if (ejemplar.estado === 'disponible') {
        const ultimaDevolucion =
          prestamosHistorial.length > 0
            ? DateUtils.toValidDate(prestamosHistorial[0].fechaDevolucionReal)
            : null;

        const fechaInicio = ultimaDevolucion || fechaAdquisicion || new Date();
        const ahora = new Date();

        // Usar DateUtils para cálculos de tiempo
        estadisticas.tiempoDisponibilidad = fechaInicio
          ? DateUtils.daysDifference(fechaInicio, ahora) || 0
          : 0;
      }

      if (ejemplar.estado === 'prestado') {
        const prestamo = await this.prestamoRepository.findOne({
          where: { ejemplarId: ejemplar.id, estado: 'activo' },
          relations: ['usuario'],
        });

        if (prestamo) {
          prestamoActual = {
            id: prestamo.id,
            usuarioId: prestamo.usuarioId,
            fechaPrestamo: prestamo.fechaPrestamo,
            fechaDevolucionPrevista: prestamo.fechaDevolucionPrevista,
            usuario: prestamo.usuario
              ? {
                  id: prestamo.usuario.id,
                  nombre: prestamo.usuario.nombre,
                  apellido: prestamo.usuario.apellido,
                  email: prestamo.usuario.email,
                }
              : null,
          };
        }
      }

      if (prestamosHistorial && prestamosHistorial.length > 0) {
        historialPrestamos = prestamosHistorial.map((p) => ({
          id: p.id,
          fechaPrestamo: p.fechaPrestamo,
          fechaDevolucion: p.fechaDevolucionReal,
          usuario: p.usuario
            ? {
                id: p.usuario.id,
                nombre: `${p.usuario.nombre} ${p.usuario.apellido}`,
              }
            : null,
        }));

        // Calcular estadísticas
        estadisticas.vecesPrestado = prestamosHistorial.length;

        if (prestamosHistorial.length > 0) {
          // Calcular tiempo promedio de devolución
          let tiempoTotalDevolucion = 0;
          let prestamosConDevolucion = 0;

          prestamosHistorial.forEach((p) => {
            if (p.fechaPrestamo && p.fechaDevolucionReal) {
              // Convertir a objetos Date válidos usando DateUtils
              const fechaPrestamo = DateUtils.toValidDate(p.fechaPrestamo);
              const fechaDevolucion = DateUtils.toValidDate(
                p.fechaDevolucionReal,
              );

              if (fechaPrestamo && fechaDevolucion) {
                const tiempoPrestamo =
                  fechaDevolucion.getTime() - fechaPrestamo.getTime();
                const diasPrestamo = tiempoPrestamo / (1000 * 3600 * 24);
                tiempoTotalDevolucion += diasPrestamo;
                prestamosConDevolucion++;
              }
            }
          });

          if (prestamosConDevolucion > 0) {
            estadisticas.tiempoPromedioDevolucion =
              tiempoTotalDevolucion / prestamosConDevolucion;
          }

          // Último préstamo
          estadisticas.ultimoPrestamo = prestamosHistorial[0].fechaPrestamo;
        }
      }

      // Eliminar el código duplicado que calculaba el tiempo de disponibilidad
      // ya que ahora lo calculamos arriba

      // Crear o actualizar documento en MongoDB
      await this.ejemplarModel.findOneAndUpdate(
        { id: ejemplar.id },
        {
          id: ejemplar.id,
          libroId: ejemplar.libroId,
          estado: ejemplar.estado,
          ubicacionId: ejemplar.ubicacionId,
          fechaAdquisicion: ejemplar.fechaAdquisicion,
          libro: ejemplar.libro
            ? {
                id: ejemplar.libro.id,
                titulo: ejemplar.libro.titulo,
                isbn: ejemplar.libro.isbn,
                autores:
                  ejemplar.libro.autores?.map((autor) => ({
                    id: autor.id,
                    nombre: autor.nombre,
                    apellido: autor.apellido,
                  })) || [],
              }
            : null,
          ubicacion: ejemplar.ubicacion
            ? {
                id: ejemplar.ubicacion.id,
                edificio: ejemplar.ubicacion.edificio,
                piso: ejemplar.ubicacion.piso,
                seccion: ejemplar.ubicacion.seccion,
                estanteria: ejemplar.ubicacion.estanteria,
              }
            : null,
          prestamoActual,
          historialPrestamos,
          estadisticas,
        },
        { upsert: true, new: true },
      );

      return true;
    } catch (error) {
      console.error(`Error sincronizando ejemplar ID ${ejemplar?.id}:`, error);
      return false;
    }
  }

  // Handlers para eventos

  async handleEjemplarCreated(data: any) {
    const ejemplar = await this.ejemplarRepository.findOne({
      where: { id: data.id },
      relations: ['libro', 'libro.autores', 'ubicacion'],
    });
    if (ejemplar) {
      await this.syncEjemplar(ejemplar);
    }
  }

  async handleEjemplarUpdated(data: any) {
    const ejemplar = await this.ejemplarRepository.findOne({
      where: { id: data.id },
      relations: ['libro', 'libro.autores', 'ubicacion'],
    });
    if (ejemplar) {
      await this.syncEjemplar(ejemplar);
    }
  }

  async handleEjemplarDeleted(data: any) {
    await this.ejemplarModel.deleteOne({ id: data.id });
  }

  async handlePrestamoCreated(data: any) {
    // Si se creó un préstamo, actualizar el ejemplar correspondiente
    if (data.ejemplarId) {
      const ejemplar = await this.ejemplarRepository.findOne({
        where: { id: data.ejemplarId },
        relations: ['libro', 'libro.autores', 'ubicacion'],
      });
      if (ejemplar) {
        await this.syncEjemplar(ejemplar);
      }
    }
  }

  async handlePrestamoDevuelto(data: any) {
    // Si se devolvió un préstamo, actualizar el ejemplar correspondiente
    if (data.ejemplarId) {
      const ejemplar = await this.ejemplarRepository.findOne({
        where: { id: data.ejemplarId },
        relations: ['libro', 'libro.autores', 'ubicacion'],
      });
      if (ejemplar) {
        await this.syncEjemplar(ejemplar);
      }
    }
  }
}
