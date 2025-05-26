import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { EventBusService } from '../../../common/events/event-bus.service';
import { UbicacionRepository } from '../repositories/ubicacion.repository';
import { UbicacionDocument } from '../schemas/ubicacion.schema';
import { EjemplarRepository } from '../../ejemplares/repositories/ejemplar.repository';

@Injectable()
export class UbicacionSyncService implements OnModuleInit {
  constructor(
    private readonly eventBus: EventBusService,
    private readonly ubicacionRepository: UbicacionRepository,
    private readonly ejemplarRepository: EjemplarRepository,
    @InjectModel(UbicacionDocument.name)
    private ubicacionModel: Model<UbicacionDocument>,
  ) {}

  onModuleInit() {
    // Suscribirse a eventos de ubicación
    this.eventBus.subscribe('ubicacion.created', (data) =>
      this.handleUbicacionCreated(data),
    );
    this.eventBus.subscribe('ubicacion.updated', (data) =>
      this.handleUbicacionUpdated(data),
    );
    this.eventBus.subscribe('ubicacion.deleted', (data) =>
      this.handleUbicacionDeleted(data),
    );

    // Suscribirse a eventos de ejemplar que afectan a ubicaciones
    this.eventBus.subscribe('ejemplar.created', (data) =>
      this.handleEjemplarCreated(data),
    );
    this.eventBus.subscribe('ejemplar.updated', (data) =>
      this.handleEjemplarUpdated(data),
    );
    this.eventBus.subscribe('ejemplar.deleted', (data) =>
      this.handleEjemplarDeleted(data),
    );

    // Iniciar sincronización completa
    this.syncAll();
  }

  async syncAll() {
    try {
      console.log('Iniciando sincronización completa de ubicaciones...');

      // Obtener todas las ubicaciones de Oracle
      const ubicaciones = await this.ubicacionRepository.find();

      // Sincronizar cada ubicación
      for (const ubicacion of ubicaciones) {
        await this.syncUbicacion(ubicacion);
      }

      console.log(`Sincronización completa: ${ubicaciones.length} ubicaciones`);
    } catch (error) {
      console.error('Error en sincronización completa de ubicaciones:', error);
    }
  }

  async syncUbicacion(ubicacion: any) {
    try {
      if (!ubicacion) return false;

      // Obtener ejemplares relacionados con esta ubicación
      const ejemplares = await this.ejemplarRepository.findByUbicacion(
        ubicacion.id,
      );

      // Procesar ejemplares para desnormalización
      const ejemplaresData = ejemplares.map((ejemplar) => ({
        id: ejemplar.id,
        estado: ejemplar.estado,
        libro: ejemplar.libro
          ? {
              id: ejemplar.libro.id,
              titulo: ejemplar.libro.titulo,
              isbn: ejemplar.libro.isbn,
            }
          : null,
      }));

      // Calcular estadísticas
      const totalEjemplares = ejemplares.length;
      const ejemplaresDisponibles = ejemplares.filter(
        (e) => e.estado === 'disponible',
      ).length;
      const ejemplaresPrestados = ejemplares.filter(
        (e) => e.estado === 'prestado',
      ).length;
      const ejemplaresEnReparacion = ejemplares.filter(
        (e) => e.estado === 'en reparación',
      ).length;

      // Calcular categorías más comunes
      const categoriasMap = new Map();

      for (const ejemplar of ejemplares) {
        if (ejemplar.libro && ejemplar.libro.categorias) {
          for (const categoria of ejemplar.libro.categorias) {
            const count = categoriasMap.get(categoria.id) || 0;
            categoriasMap.set(categoria.id, count + 1);
            // Guardar el nombre de la categoría también
            if (!categoriasMap.has(`nombre-${categoria.id}`)) {
              categoriasMap.set(`nombre-${categoria.id}`, categoria.nombre);
            }
          }
        }
      }

      // Convertir mapa a array ordenado
      const categoriasMasComunes = Array.from(categoriasMap.keys())
        .filter((key) => typeof key === 'number')
        .map((id) => ({
          id,
          nombre: categoriasMap.get(`nombre-${id}`),
          cantidad: categoriasMap.get(id),
        }))
        .sort((a, b) => b.cantidad - a.cantidad)
        .slice(0, 5); // Top 5

      // Construir ubicación completa
      const partes = [];
      if (ubicacion.edificio) partes.push(`Edificio ${ubicacion.edificio}`);
      if (ubicacion.piso) partes.push(`Piso ${ubicacion.piso}`);
      if (ubicacion.seccion) partes.push(`Sección ${ubicacion.seccion}`);
      if (ubicacion.estanteria)
        partes.push(`Estantería ${ubicacion.estanteria}`);

      const ubicacionCompleta = partes.join(' > ');

      // Crear o actualizar documento en MongoDB
      await this.ubicacionModel.findOneAndUpdate(
        { id: ubicacion.id },
        {
          id: ubicacion.id,
          edificio: ubicacion.edificio,
          piso: ubicacion.piso,
          seccion: ubicacion.seccion,
          estanteria: ubicacion.estanteria,
          descripcion: ubicacion.descripcion,
          ejemplares: ejemplaresData,
          ubicacionCompleta,
          estadisticas: {
            totalEjemplares,
            ejemplaresDisponibles,
            ejemplaresPrestados,
            ejemplaresEnReparacion,
            categoriasMasComunes,
          },
        },
        { upsert: true, new: true },
      );

      return true;
    } catch (error) {
      console.error(
        `Error sincronizando ubicación ID ${ubicacion?.id}:`,
        error,
      );
      return false;
    }
  }

  // Handlers para eventos

  async handleUbicacionCreated(data: any) {
    const ubicacion = await this.ubicacionRepository.findOne({
      where: { id: data.id },
    });
    if (ubicacion) {
      await this.syncUbicacion(ubicacion);
    }
  }

  async handleUbicacionUpdated(data: any) {
    const ubicacion = await this.ubicacionRepository.findOne({
      where: { id: data.id },
    });
    if (ubicacion) {
      await this.syncUbicacion(ubicacion);
    }
  }

  async handleUbicacionDeleted(data: any) {
    await this.ubicacionModel.deleteOne({ id: data.id });
  }

  async handleEjemplarCreated(data: any) {
    // Si el ejemplar tiene ubicación, sincronizar la ubicación
    const ejemplar = await this.ejemplarRepository.findOne({
      where: { id: data.id },
      relations: ['ubicacion'],
    });

    if (ejemplar && ejemplar.ubicacionId) {
      const ubicacion = await this.ubicacionRepository.findOne({
        where: { id: ejemplar.ubicacionId },
      });
      if (ubicacion) {
        await this.syncUbicacion(ubicacion);
      }
    }
  }

  async handleEjemplarUpdated(data: any) {
    // Si se cambió la ubicación, actualizar ambas ubicaciones (antigua y nueva)
    const ejemplar = await this.ejemplarRepository.findOne({
      where: { id: data.id },
    });

    if (ejemplar && ejemplar.ubicacionId) {
      const ubicacion = await this.ubicacionRepository.findOne({
        where: { id: ejemplar.ubicacionId },
      });
      if (ubicacion) {
        await this.syncUbicacion(ubicacion);
      }
    }
  }

  async handleEjemplarDeleted(data: any) {
    // Si el ejemplar tenía ubicación, sincronizar la ubicación
    if (data.ubicacionId) {
      const ubicacion = await this.ubicacionRepository.findOne({
        where: { id: data.ubicacionId },
      });
      if (ubicacion) {
        await this.syncUbicacion(ubicacion);
      }
    }
  }
}
