import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Prestamo } from '../../prestamos/entities/prestamo.entity';
import { Usuario } from '../../usuarios/entities/usuario.entity';
import { Ejemplar } from '../../ejemplares/entities/ejemplar.entity';

@Entity({ name: 'Historial_Prestamos' })
export class HistorialPrestamo {
  @PrimaryGeneratedColumn({ name: 'historial_id' })
  id: number;

  @Column({ name: 'prestamo_id' })
  prestamoId: number;

  @Column({ name: 'usuario_id' })
  usuarioId: number;

  @Column({ name: 'ejemplar_id' })
  ejemplarId: number;

  @Column({ name: 'estado_anterior', length: 10 })
  estadoAnterior: string;

  @Column({ name: 'estado_nuevo', length: 10 })
  estadoNuevo: string;

  @Column({ name: 'fecha_cambio', type: 'date' })
  fechaCambio: Date;

  @Column({ name: 'usuario_db', length: 30 })
  usuarioDb: string;

  @ManyToOne(() => Prestamo)
  @JoinColumn({ name: 'prestamo_id' })
  prestamo: Prestamo;

  @ManyToOne(() => Usuario)
  @JoinColumn({ name: 'usuario_id' })
  usuario: Usuario;

  @ManyToOne(() => Ejemplar)
  @JoinColumn({ name: 'ejemplar_id' })
  ejemplar: Ejemplar;
}
