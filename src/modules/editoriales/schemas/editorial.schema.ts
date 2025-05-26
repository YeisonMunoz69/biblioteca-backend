import { Schema, Prop, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({
  collection: 'editoriales',
  timestamps: true,
})
export class EditorialDocument extends Document {
  @Prop({ required: true })
  id: number; // ID de Oracle para sincronización

  @Prop({ required: true })
  nombre: string;

  @Prop()
  pais: string;

  @Prop()
  sitioWeb: string;

  // Relaciones desnormalizadas
  @Prop({ type: [Object] })
  libros: Array<{
    id: number;
    titulo: string;
    isbn: string;
    anioPublicacion: number;
  }>;

  // Estadísticas
  @Prop({ type: Object })
  estadisticas: {
    totalLibros: number;
    paisesOperacion: string[];
    aniosMasPublicados: Array<{
      anio: number;
      cantidad: number;
    }>;
  };
}

export const EditorialSchema = SchemaFactory.createForClass(EditorialDocument);

// Índices para optimizar consultas
EditorialSchema.index({ nombre: 'text' });
EditorialSchema.index({ pais: 1 });
EditorialSchema.index({ 'estadisticas.totalLibros': 1 });
