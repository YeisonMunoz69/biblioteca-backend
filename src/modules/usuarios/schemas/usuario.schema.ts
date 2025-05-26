import { Schema, Prop, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({
  collection: 'usuarios',
  timestamps: true,
})
export class UsuarioDocument extends Document {
  @Prop({ required: true })
  id: number; // ID de Oracle para sincronización

  @Prop({ required: true })
  nombre: string;

  @Prop({ required: true })
  apellido: string;

  @Prop()
  email: string;

  @Prop()
  telefono: string;

  @Prop({ required: true })
  tipoUsuario: string;

  @Prop()
  fechaRegistro: Date;

  // Campos adicionales para optimizar consultas
  @Prop()
  nombreCompleto: string; // Campo calculado para búsquedas

  @Prop({ type: Object })
  prestamosActivos: any[]; // Prestamos activos embebidos para consultas rápidas

  @Prop({ type: Object })
  historialPrestamos: any[]; // Historial de préstamos embebido

  @Prop({ type: Object })
  estadisticas: {
    totalPrestamos: number;
    prestamosActivos: number;
    prestamosVencidos: number;
    ultimaActividad: Date;
  };
}

export const UsuarioSchema = SchemaFactory.createForClass(UsuarioDocument);

// Índices para optimizar consultas
UsuarioSchema.index({ email: 1 }, { unique: true });
UsuarioSchema.index({ nombreCompleto: 'text' });
UsuarioSchema.index({ tipoUsuario: 1 });
