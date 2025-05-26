import { Schema, Prop, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({
  collection: 'categorias',
  timestamps: true,
})
export class CategoriaDocument extends Document {
  @Prop({ required: true })
  id: number; // ID de Oracle para sincronización

  @Prop({ required: true })
  nombre: string;

  @Prop()
  descripcion: string;

  @Prop()
  categoriaPadreId: number;

  // Relaciones desnormalizadas
  @Prop({ type: Object })
  categoriaPadre: {
    id: number;
    nombre: string;
  };

  @Prop({ type: [Object] })
  subcategorias: Array<{
    id: number;
    nombre: string;
  }>;

  @Prop({ type: [Object] })
  libros: Array<{
    id: number;
    titulo: string;
    isbn: string;
  }>;

  // Campos calculados para jerarquía
  @Prop()
  nivel: number; // 0 para categorías principales, 1+ para subcategorías

  @Prop()
  rutaCompleta: string; // Ej: "Ciencia > Física > Mecánica Cuántica"

  // Estadísticas
  @Prop({ type: Object })
  estadisticas: {
    totalLibros: number;
    totalSubcategorias: number;
  };
}

export const CategoriaSchema = SchemaFactory.createForClass(CategoriaDocument);

// Índices para optimizar consultas
CategoriaSchema.index({ nombre: 'text', descripcion: 'text' });
CategoriaSchema.index({ categoriaPadreId: 1 });
CategoriaSchema.index({ nivel: 1 });
CategoriaSchema.index({ 'estadisticas.totalLibros': 1 });
