import { Schema, Prop, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({
  collection: 'historial_prestamos',
  timestamps: true,
})
export class HistorialPrestamoDocument extends Document {
  @Prop({ required: true })
  id: number; // ID de Oracle para sincronización

  @Prop({ required: true })
  prestamoId: number;

  @Prop({ required: true })
  usuarioId: number;

  @Prop({ required: true })
  ejemplarId: number;

  @Prop({ required: true })
  estadoAnterior: string;

  @Prop({ required: true })
  estadoNuevo: string;

  @Prop({ required: true })
  fechaCambio: Date;

  @Prop()
  usuarioDb: string;

  // Relaciones desnormalizadas
  @Prop({ type: Object })
  prestamo: {
    id: number;
    fechaPrestamo: Date;
    fechaDevolucionPrevista: Date;
    fechaDevolucionReal: Date;
    estado: string;
  };

  @Prop({ type: Object })
  usuario: {
    id: number;
    nombre: string;
    apellido: string;
    email: string;
    tipoUsuario: string;
  };

  @Prop({ type: Object })
  ejemplar: {
    id: number;
    estado: string;
    libro: {
      id: number;
      titulo: string;
      isbn: string;
    };
  };

  // Metadatos adicionales para análisis
  @Prop()
  tipoTransaccion: string; // 'prestamo', 'renovacion', 'devolucion', 'cambio_estado'

  @Prop({ type: Object })
  metadatos: {
    diasPrestamo: number;
    enTiempo: boolean;
    diasRetraso: number;
  };
}

export const HistorialPrestamoSchema = SchemaFactory.createForClass(
  HistorialPrestamoDocument,
);

// Índices para optimizar consultas
HistorialPrestamoSchema.index({ prestamoId: 1 });
HistorialPrestamoSchema.index({ usuarioId: 1 });
HistorialPrestamoSchema.index({ ejemplarId: 1 });
HistorialPrestamoSchema.index({ fechaCambio: -1 });
HistorialPrestamoSchema.index({ 'ejemplar.libro.id': 1 });
HistorialPrestamoSchema.index({ tipoTransaccion: 1 });
