import { Schema, Prop, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({
  collection: 'autores',
  timestamps: true,
})
export class AutorDocument extends Document {
  @Prop({ required: true })
  id: number; // ID de Oracle para sincronización

  @Prop({ required: true })
  nombre: string;

  @Prop({ required: true })
  apellido: string;

  @Prop()
  nacionalidad: string;

  @Prop()
  fechaNacimiento: Date;

  // Campo calculado para búsquedas
  @Prop()
  nombreCompleto: string;

  // Relaciones desnormalizadas
  @Prop({ type: [Object] })
  libros: Array<{
    id: number;
    titulo: string;
    isbn: string;
    anioPublicacion: number;
  }>;

  // Campos calculados para estadísticas
  @Prop({ type: Object })
  estadisticas: {
    totalLibros: number;
    librosMasRecientes: Array<{
      id: number;
      titulo: string;
      anioPublicacion: number;
    }>;
  };
}

export const AutorSchema = SchemaFactory.createForClass(AutorDocument);

// Índices para optimizar consultas
AutorSchema.index({ nombre: 'text', apellido: 'text', nombreCompleto: 'text' });
AutorSchema.index({ nacionalidad: 1 });
