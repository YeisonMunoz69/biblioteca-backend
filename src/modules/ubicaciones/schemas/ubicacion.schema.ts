import { Schema, Prop, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({
  collection: 'ubicaciones',
  timestamps: true,
})
export class UbicacionDocument extends Document {
  @Prop({ required: true })
  id: number; // ID de Oracle para sincronización

  @Prop({ required: true })
  edificio: string;

  @Prop()
  piso: string;

  @Prop()
  seccion: string;

  @Prop()
  estanteria: string;

  @Prop()
  descripcion: string;

  // Relaciones desnormalizadas
  @Prop({ type: [Object] })
  ejemplares: Array<{
    id: number;
    estado: string;
    libro: {
      id: number;
      titulo: string;
      isbn: string;
    };
  }>;

  // Campos calculados para búsqueda
  @Prop()
  ubicacionCompleta: string; // "Edificio A > Piso 2 > Sección Historia > Estantería H1"

  // Estadísticas
  @Prop({ type: Object })
  estadisticas: {
    totalEjemplares: number;
    ejemplaresDisponibles: number;
    ejemplaresPrestados: number;
    ejemplaresEnReparacion: number;
    categoriasMasComunes: Array<{
      id: number;
      nombre: string;
      cantidad: number;
    }>;
  };
}

export const UbicacionSchema = SchemaFactory.createForClass(UbicacionDocument);

// Índices para optimizar consultas
UbicacionSchema.index({
  edificio: 'text',
  seccion: 'text',
  estanteria: 'text',
  ubicacionCompleta: 'text',
});
UbicacionSchema.index({ edificio: 1 });
UbicacionSchema.index({ piso: 1 });
UbicacionSchema.index({ seccion: 1 });
UbicacionSchema.index({ estanteria: 1 });
