import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { EventBusService } from '../../../common/events/event-bus.service';
import { EditorialRepository } from '../repositories/editorial.repository';
import { EditorialDocument } from '../schemas/editorial.schema';

@Injectable()
export class EditorialSyncService implements OnModuleInit {
  constructor(
    private readonly eventBus: EventBusService,
    private readonly editorialRepository: EditorialRepository,
    @InjectModel(EditorialDocument.name)
    private editorialModel: Model<EditorialDocument>,
  ) {}

  onModuleInit() {
    // Suscribirse a eventos de editorial
    this.eventBus.subscribe('editorial.created', (data) =>
      this.handleEditorialCreated(data),
    );
    this.eventBus.subscribe('editorial.updated', (data) =>
      this.handleEditorialUpdated(data),
    );
    this.eventBus.subscribe('editorial.deleted', (data) =>
      this.handleEditorialDeleted(data),
    );

    // Suscribirse a eventos de libro que afectan a editoriales
    this.eventBus.subscribe('libro.created', (data) =>
      this.handleLibroCreated(data),
    );
    this.eventBus.subscribe('libro.updated', (data) =>
      this.handleLibroUpdated(data),
    );

    // Iniciar sincronización completa
    this.syncAll();
  }

  async syncAll() {
    try {
      console.log('Iniciando sincronización completa de editoriales...');

      // Obtener todas las editoriales de Oracle
      const editoriales = await this.editorialRepository.find({
        relations: ['libros'],
      });

      // Sincronizar cada editorial
      for (const editorial of editoriales) {
        await this.syncEditorial(editorial);
      }

      console.log(`Sincronización completa: ${editoriales.length} editoriales`);
    } catch (error) {
      console.error('Error en sincronización completa de editoriales:', error);
    }
  }

  async syncEditorial(editorial: any) {
    try {
      if (!editorial) return false;

      // Cargar relaciones si no están presentes
      if (!editorial.libros) {
        editorial = await this.editorialRepository.findOne({
          where: { id: editorial.id },
          relations: ['libros'],
        });
        if (!editorial) return false;
      }

      // Mapear libros para guardar en MongoDB
      const libros =
        editorial.libros?.map((libro) => ({
          id: libro.id,
          titulo: libro.titulo,
          isbn: libro.isbn,
          anioPublicacion: libro.anioPublicacion,
        })) || [];

      // Calcular estadísticas
      const totalLibros = libros.length;

      // Contar libros por país (si hay información)
      const paisesSet = new Set<string>();
      if (editorial.pais) {
        paisesSet.add(editorial.pais);
      }
      const paisesOperacion = Array.from(paisesSet);

      // Contar libros por año de publicación
      const aniosMap = new Map<number, number>();
      libros.forEach((libro) => {
        if (libro.anioPublicacion) {
          const count = aniosMap.get(libro.anioPublicacion) || 0;
          aniosMap.set(libro.anioPublicacion, count + 1);
        }
      });

      // Convertir el mapa a un array y ordenar por cantidad descendente
      const aniosMasPublicados = Array.from(aniosMap.entries())
        .map(([anio, cantidad]) => ({ anio, cantidad }))
        .sort((a, b) => b.cantidad - a.cantidad)
        .slice(0, 5); // Tomar los 5 años con más publicaciones

      // Crear o actualizar documento en MongoDB
      await this.editorialModel.findOneAndUpdate(
        { id: editorial.id },
        {
          id: editorial.id,
          nombre: editorial.nombre,
          pais: editorial.pais,
          sitioWeb: editorial.sitioWeb,
          libros,
          estadisticas: {
            totalLibros,
            paisesOperacion,
            aniosMasPublicados,
          },
        },
        { upsert: true, new: true },
      );

      return true;
    } catch (error) {
      console.error(
        `Error sincronizando editorial ID ${editorial?.id}:`,
        error,
      );
      return false;
    }
  }

  // Handlers para eventos

  async handleEditorialCreated(data: any) {
    const editorial = await this.editorialRepository.findOne({
      where: { id: data.id },
      relations: ['libros'],
    });
    if (editorial) {
      await this.syncEditorial(editorial);
    }
  }

  async handleEditorialUpdated(data: any) {
    const editorial = await this.editorialRepository.findOne({
      where: { id: data.id },
      relations: ['libros'],
    });
    if (editorial) {
      await this.syncEditorial(editorial);
    }
  }

  async handleEditorialDeleted(data: any) {
    await this.editorialModel.deleteOne({ id: data.id });
  }

  async handleLibroCreated(data: any) {
    // Si el libro tiene editorial, sincronizar la editorial
    if (data.editorialId) {
      const editorial = await this.editorialRepository.findOne({
        where: { id: data.editorialId },
        relations: ['libros'],
      });
      if (editorial) {
        await this.syncEditorial(editorial);
      }
    }
  }

  async handleLibroUpdated(data: any) {
    // Similar a handleLibroCreated
    if (data.editorialId) {
      const editorial = await this.editorialRepository.findOne({
        where: { id: data.editorialId },
        relations: ['libros'],
      });
      if (editorial) {
        await this.syncEditorial(editorial);
      }
    }
  }
}
