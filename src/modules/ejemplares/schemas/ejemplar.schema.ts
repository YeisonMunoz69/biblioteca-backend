import { Schema, Prop, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({
  collection: 'ejemplares',
  timestamps: true,
})
export class EjemplarDocument extends Document {
  @Prop({ required: true })
  id: number; // ID de Oracle para sincronización

  @Prop({ required: true })
  libroId: number;

  @Prop({ required: true })
  estado: string; // 'disponible', 'prestado', 'en reparación'

  @Prop()
  ubicacionId: number;

  @Prop()
  fechaAdquisicion: Date;

  // Relaciones desnormalizadas
  @Prop({ type: Object })
  libro: {
    id: number;
    titulo: string;
    isbn: string;
    autores: Array<{
      id: number;
      nombre: string;
      apellido: string;
    }>;
  };

  @Prop({ type: Object })
  ubicacion: {
    id: number;
    edificio: string;
    piso: string;
    seccion: string;
    estanteria: string;
  };

  // Información de préstamos
  @Prop({ type: Object })
  prestamoActual: {
    id: number;
    usuarioId: number;
    fechaPrestamo: Date;
    fechaDevolucionPrevista: Date;
    usuario: {
      id: number;
      nombre: string;
      apellido: string;
      email: string;
    };
  };

  @Prop({ type: [Object] })
  historialPrestamos: Array<{
    id: number;
    fechaPrestamo: Date;
    fechaDevolucion: Date;
    usuario: {
      id: number;
      nombre: string;
    };
  }>;

  // Campos calculados para estadísticas
  @Prop({ type: Object })
  estadisticas: {
    vecesPrestado: number;
    tiempoPromedioDevolucion: number; // en días
    ultimoPrestamo: Date;
    tiempoDisponibilidad: number; // en días (cuánto tiempo ha estado disponible)
  };
}

export const EjemplarSchema = SchemaFactory.createForClass(EjemplarDocument);

// Índices para optimizar consultas
EjemplarSchema.index({ libroId: 1 });
EjemplarSchema.index({ estado: 1 });
EjemplarSchema.index({ ubicacionId: 1 });
EjemplarSchema.index({ 'libro.titulo': 'text' });
