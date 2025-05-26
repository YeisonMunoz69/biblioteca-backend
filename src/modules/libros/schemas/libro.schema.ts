import { Schema, Prop, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({
  collection: 'libros',
  timestamps: true,
})
export class LibroDocument extends Document {
  @Prop({ required: true })
  id: number; // ID de Oracle para sincronización

  @Prop({ required: true })
  titulo: string;

  @Prop()
  isbn: string;

  @Prop()
  anioPublicacion: number;

  @Prop()
  editorialId: number;

  @Prop()
  idioma: string;

  @Prop()
  descripcion: string;

  // Relaciones desnormalizadas para lecturas rápidas
  @Prop({ type: Object })
  editorial: {
    id: number;
    nombre: string;
    pais: string;
  };

  @Prop({ type: [Object] })
  autores: Array<{
    id: number;
    nombre: string;
    apellido: string;
    nacionalidad: string;
  }>;

  @Prop({ type: [Object] })
  categorias: Array<{
    id: number;
    nombre: string;
    descripcion: string;
  }>;

  @Prop({ type: [Object] })
  ejemplares: Array<{
    id: number;
    estado: string;
    ubicacion?: {
      id: number;
      edificio: string;
      piso: string;
      seccion: string;
      estanteria: string;
    };
  }>;

  // Campos calculados para estadísticas
  @Prop({ type: Object })
  estadisticas: {
    totalEjemplares: number;
    disponibles: number;
    prestados: number;
    enReparacion: number;
    vecesPrestado: number;
    ultimoPrestamo: Date;
  };
}

export const LibroSchema = SchemaFactory.createForClass(LibroDocument);

// Índices para optimizar consultas
LibroSchema.index(
  { titulo: 'text', descripcion: 'text' },
  {
    weights: { titulo: 10, descripcion: 5 },
  },
);
LibroSchema.index({ isbn: 1 }, { unique: true, sparse: true });
LibroSchema.index({ anioPublicacion: 1 });
LibroSchema.index({ idioma: 1 });
LibroSchema.index({ editorialId: 1 });
LibroSchema.index({ 'autores.id': 1 });
LibroSchema.index({ 'categorias.id': 1 });
