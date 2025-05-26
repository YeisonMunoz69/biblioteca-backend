import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { EventBusService } from '../../../common/events/event-bus.service';
import { AutorRepository } from '../repositories/autor.repository';
import { AutorDocument } from '../schemas/autor.schema';

@Injectable()
export class AutorSyncService implements OnModuleInit {
  constructor(
    private readonly eventBus: EventBusService,
    private readonly autorRepository: AutorRepository,
    @InjectModel(AutorDocument.name)
    private autorModel: Model<AutorDocument>,
  ) {}

  onModuleInit() {
    // Suscribirse a eventos de autor
    this.eventBus.subscribe('autor.created', (data) =>
      this.handleAutorCreated(data),
    );
    this.eventBus.subscribe('autor.updated', (data) =>
      this.handleAutorUpdated(data),
    );
    this.eventBus.subscribe('autor.deleted', (data) =>
      this.handleAutorDeleted(data),
    );

    // Suscribirse a eventos de libro que afectan a autores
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
      console.log('Iniciando sincronización completa de autores...');

      // Obtener todos los autores de Oracle
      const autores = await this.autorRepository.find({
        relations: ['libros'],
      });

      // Sincronizar cada autor
      for (const autor of autores) {
        await this.syncAutor(autor);
      }

      console.log(`Sincronización completa: ${autores.length} autores`);
    } catch (error) {
      console.error('Error en sincronización completa de autores:', error);
    }
  }

  async syncAutor(autor: any) {
    try {
      if (!autor) return false;

      // Cargar relaciones si no están presentes
      if (!autor.libros) {
        autor = await this.autorRepository.findOne({
          where: { id: autor.id },
          relations: ['libros'],
        });
        if (!autor) return false;
      }

      // Mapear libros para guardar en MongoDB
      const libros =
        autor.libros?.map((libro) => ({
          id: libro.id,
          titulo: libro.titulo,
          isbn: libro.isbn,
          anioPublicacion: libro.anioPublicacion,
        })) || [];

      // Calcular libros más recientes (top 3)
      const librosMasRecientes = [...libros]
        .sort((a, b) => (b.anioPublicacion || 0) - (a.anioPublicacion || 0))
        .slice(0, 3);

      // Crear o actualizar documento en MongoDB
      await this.autorModel.findOneAndUpdate(
        { id: autor.id },
        {
          id: autor.id,
          nombre: autor.nombre,
          apellido: autor.apellido,
          nacionalidad: autor.nacionalidad,
          fechaNacimiento: autor.fechaNacimiento,
          nombreCompleto: `${autor.nombre} ${autor.apellido}`,
          libros,
          estadisticas: {
            totalLibros: libros.length,
            librosMasRecientes,
          },
        },
        { upsert: true, new: true },
      );

      return true;
    } catch (error) {
      console.error(`Error sincronizando autor ID ${autor?.id}:`, error);
      return false;
    }
  }

  // Handlers para eventos

  async handleAutorCreated(data: any) {
    const autor = await this.autorRepository.findOne({
      where: { id: data.id },
      relations: ['libros'],
    });
    if (autor) {
      await this.syncAutor(autor);
    }
  }

  async handleAutorUpdated(data: any) {
    const autor = await this.autorRepository.findOne({
      where: { id: data.id },
      relations: ['libros'],
    });
    if (autor) {
      await this.syncAutor(autor);
    }
  }

  async handleAutorDeleted(data: any) {
    await this.autorModel.deleteOne({ id: data.id });
  }

  async handleLibroCreated(data: any) {
    // Sincronizar todos los autores relacionados con este libro
    if (data.autoresIds && data.autoresIds.length > 0) {
      for (const autorId of data.autoresIds) {
        const autor = await this.autorRepository.findOne({
          where: { id: autorId },
          relations: ['libros'],
        });
        if (autor) {
          await this.syncAutor(autor);
        }
      }
    }
  }

  async handleLibroUpdated(data: any) {
    // Similar a handleLibroCreated
    if (data.autoresIds && data.autoresIds.length > 0) {
      for (const autorId of data.autoresIds) {
        const autor = await this.autorRepository.findOne({
          where: { id: autorId },
          relations: ['libros'],
        });
        if (autor) {
          await this.syncAutor(autor);
        }
      }
    }
  }
}
