import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { EventBusService } from '../../../common/events/event-bus.service';
import { CategoriaRepository } from '../repositories/categoria.repository';
import { CategoriaDocument } from '../schemas/categoria.schema';

@Injectable()
export class CategoriaSyncService implements OnModuleInit {
  constructor(
    private readonly eventBus: EventBusService,
    private readonly categoriaRepository: CategoriaRepository,
    @InjectModel(CategoriaDocument.name)
    private categoriaModel: Model<CategoriaDocument>,
  ) {}

  onModuleInit() {
    // Suscribirse a eventos de categoría
    this.eventBus.subscribe('categoria.created', (data) =>
      this.handleCategoriaCreated(data),
    );
    this.eventBus.subscribe('categoria.updated', (data) =>
      this.handleCategoriaUpdated(data),
    );
    this.eventBus.subscribe('categoria.deleted', (data) =>
      this.handleCategoriaDeleted(data),
    );

    // Suscribirse a eventos de libro que afectan a categorías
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
      console.log('Iniciando sincronización completa de categorías...');

      // Obtener todas las categorías de Oracle
      const categorias = await this.categoriaRepository.find({
        relations: ['categoriaPadre', 'subcategorias', 'libros'],
      });

      // Sincronizar cada categoría
      for (const categoria of categorias) {
        await this.syncCategoria(categoria);
      }

      // Actualizar las rutas completas después de sincronizar todas las categorías
      await this.actualizarRutasCompletas();

      console.log(`Sincronización completa: ${categorias.length} categorías`);
    } catch (error) {
      console.error('Error en sincronización completa de categorías:', error);
    }
  }

  async syncCategoria(categoria: any) {
    try {
      if (!categoria) return false;

      // Cargar relaciones si no están presentes
      if (!categoria.subcategorias || !categoria.libros) {
        categoria = await this.categoriaRepository.findOne({
          where: { id: categoria.id },
          relations: ['categoriaPadre', 'subcategorias', 'libros'],
        });
        if (!categoria) return false;
      }

      // Determinar el nivel en la jerarquía
      const nivel = categoria.categoriaPadreId ? 1 : 0; // Simplificado para este ejemplo

      // Calcular estadísticas
      const totalLibros = categoria.libros?.length || 0;
      const totalSubcategorias = categoria.subcategorias?.length || 0;

      // Crear o actualizar documento en MongoDB
      await this.categoriaModel.findOneAndUpdate(
        { id: categoria.id },
        {
          id: categoria.id,
          nombre: categoria.nombre,
          descripcion: categoria.descripcion,
          categoriaPadreId: categoria.categoriaPadreId,
          categoriaPadre: categoria.categoriaPadre
            ? {
                id: categoria.categoriaPadre.id,
                nombre: categoria.categoriaPadre.nombre,
              }
            : null,
          subcategorias:
            categoria.subcategorias?.map((subcat) => ({
              id: subcat.id,
              nombre: subcat.nombre,
            })) || [],
          libros:
            categoria.libros?.map((libro) => ({
              id: libro.id,
              titulo: libro.titulo,
              isbn: libro.isbn,
            })) || [],
          nivel,
          // La ruta completa se actualizará después
          estadisticas: {
            totalLibros,
            totalSubcategorias,
          },
        },
        { upsert: true, new: true },
      );

      return true;
    } catch (error) {
      console.error(
        `Error sincronizando categoría ID ${categoria?.id}:`,
        error,
      );
      return false;
    }
  }

  async actualizarRutasCompletas() {
    // Obtener todas las categorías de MongoDB
    const categorias = await this.categoriaModel.find().exec();

    // Construir un mapa para búsquedas rápidas
    const categoriasMap = new Map();
    for (const cat of categorias) {
      categoriasMap.set(cat.id, cat);
    }

    // Actualizar la ruta completa para cada categoría
    for (const categoria of categorias) {
      const ruta = this.construirRutaCompleta(categoria, categoriasMap);
      await this.categoriaModel.updateOne(
        { id: categoria.id },
        { rutaCompleta: ruta },
      );
    }
  }

  construirRutaCompleta(
    categoria: any,
    categoriasMap: Map<number, any>,
  ): string {
    if (!categoria.categoriaPadreId) {
      return categoria.nombre;
    }

    const categoriaPadre = categoriasMap.get(categoria.categoriaPadreId);
    if (!categoriaPadre) {
      return categoria.nombre;
    }

    const rutaPadre = this.construirRutaCompleta(categoriaPadre, categoriasMap);
    return `${rutaPadre} > ${categoria.nombre}`;
  }

  // Handlers para eventos

  async handleCategoriaCreated(data: any) {
    const categoria = await this.categoriaRepository.findOne({
      where: { id: data.id },
      relations: ['categoriaPadre', 'subcategorias', 'libros'],
    });
    if (categoria) {
      await this.syncCategoria(categoria);
      await this.actualizarRutasCompletas();
    }
  }

  async handleCategoriaUpdated(data: any) {
    const categoria = await this.categoriaRepository.findOne({
      where: { id: data.id },
      relations: ['categoriaPadre', 'subcategorias', 'libros'],
    });
    if (categoria) {
      await this.syncCategoria(categoria);
      await this.actualizarRutasCompletas();
    }
  }

  async handleCategoriaDeleted(data: any) {
    await this.categoriaModel.deleteOne({ id: data.id });
    await this.actualizarRutasCompletas();
  }

  async handleLibroCreated(data: any) {
    // Sincronizar todas las categorías relacionadas con este libro
    if (data.categoriasIds && data.categoriasIds.length > 0) {
      for (const categoriaId of data.categoriasIds) {
        const categoria = await this.categoriaRepository.findOne({
          where: { id: categoriaId },
          relations: ['categoriaPadre', 'subcategorias', 'libros'],
        });
        if (categoria) {
          await this.syncCategoria(categoria);
        }
      }
    }
  }

  async handleLibroUpdated(data: any) {
    // Similar a handleLibroCreated
    if (data.categoriasIds && data.categoriasIds.length > 0) {
      for (const categoriaId of data.categoriasIds) {
        const categoria = await this.categoriaRepository.findOne({
          where: { id: categoriaId },
          relations: ['categoriaPadre', 'subcategorias', 'libros'],
        });
        if (categoria) {
          await this.syncCategoria(categoria);
        }
      }
    }
  }
}
