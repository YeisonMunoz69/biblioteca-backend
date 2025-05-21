import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Prestamo } from '../../prestamos/entities/prestamo.entity';

@Entity({ name: 'HISTORIAL_PRESTAMOS' })
export class HistorialPrestamo {
  @PrimaryGeneratedColumn({ name: 'HISTORIAL_ID' })
  id: number;

  @Column({ name: 'PRESTAMO_ID' })
  prestamoId: number;

  @Column({ name: 'USUARIO_ID' })
  usuarioId: number;

  @Column({ name: 'EJEMPLAR_ID' })
  ejemplarId: number;

  @Column({ name: 'ESTADO_ANTERIOR', length: 10 })
  estadoAnterior: string;

  @Column({ name: 'ESTADO_NUEVO', length: 10 })
  estadoNuevo: string;

  @Column({ name: 'FECHA_CAMBIO', type: 'date' })
  fechaCambio: Date;

  @Column({ name: 'USUARIO_DB', length: 30 })
  usuarioDb: string;

  @ManyToOne(() => Prestamo, (prestamo) => prestamo.historiales)
  @JoinColumn({ name: 'PRESTAMO_ID' })
  prestamo: Prestamo;
}
