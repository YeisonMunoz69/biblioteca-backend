import { Schema, Prop, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({
  collection: 'prestamos',
  timestamps: true,
})
export class PrestamoDocument extends Document {
  @Prop({ required: true })
  id: number; // ID de Oracle para sincronización

  @Prop({ required: true })
  usuarioId: number;

  @Prop({ required: true })
  ejemplarId: number;

  @Prop({ required: true })
  fechaPrestamo: Date;

  @Prop({ required: true })
  fechaDevolucionPrevista: Date;

  @Prop()
  fechaDevolucionReal: Date;

  @Prop({ required: true })
  estado: string; // 'activo', 'atrasado', 'devuelto'

  @Prop({ type: Number })
  diasRetraso: number; // Campo calculado

  // Relaciones desnormalizadas para lecturas rápidas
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
      autores: Array<{
        id: number;
        nombre: string;
        apellido: string;
      }>;
    };
    ubicacion?: {
      id: number;
      edificio: string;
      piso: string;
      seccion: string;
      estanteria: string;
    };
  };

  // Campos para notificaciones y seguimiento
  @Prop({ type: Boolean, default: false })
  notificacionEnviada: boolean;

  @Prop()
  ultimaNotificacion: Date;

  @Prop({ type: [Object] })
  historiales: Array<{
    id: number;
    estadoAnterior: string;
    estadoNuevo: string;
    fechaCambio: Date;
  }>;
}

export const PrestamoSchema = SchemaFactory.createForClass(PrestamoDocument);

// Índices para optimizar consultas
PrestamoSchema.index({ usuarioId: 1 });
PrestamoSchema.index({ ejemplarId: 1 });
PrestamoSchema.index({ estado: 1 });
PrestamoSchema.index({ fechaPrestamo: 1 });
PrestamoSchema.index({ fechaDevolucionPrevista: 1 });
PrestamoSchema.index({ 'usuario.id': 1 });
PrestamoSchema.index({ 'ejemplar.libro.id': 1 });
PrestamoSchema.index(
  {
    estado: 1,
    fechaDevolucionPrevista: 1,
  },
  {
    name: 'idx_prestamos_vencidos',
  },
);
