import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  ManyToOne,
  JoinColumn,
  OneToMany,
} from 'typeorm';
import { Usuario } from '../../usuarios/entities/usuario.entity';
import { Ejemplar } from '../../ejemplares/entities/ejemplar.entity';
import { HistorialPrestamo } from '../../historial-prestamos/entities/historial-prestamo.entity';

@Entity({ name: 'PRESTAMOS' })
export class Prestamo {
  @PrimaryGeneratedColumn({ name: 'PRESTAMO_ID' })
  id: number;

  @Column({ name: 'USUARIO_ID' })
  usuarioId: number;

  @Column({ name: 'EJEMPLAR_ID' })
  ejemplarId: number;

  @Column({ name: 'FECHA_PRESTAMO', type: 'date' })
  fechaPrestamo: Date;

  @Column({ name: 'FECHA_DEVOLUCION_PREVISTA', type: 'date' })
  fechaDevolucionPrevista: Date;

  @Column({ name: 'FECHA_DEVOLUCION_REAL', type: 'date', nullable: true })
  fechaDevolucionReal: Date;

  @Column({ name: 'ESTADO', length: 10 })
  estado: string;

  @OneToMany(() => HistorialPrestamo, (historial) => historial.prestamo)
  historiales: HistorialPrestamo[];

  @ManyToOne(() => Usuario)
  @JoinColumn({ name: 'USUARIO_ID' })
  usuario: Usuario;

  @ManyToOne(() => Ejemplar)
  @JoinColumn({ name: 'EJEMPLAR_ID' })
  ejemplar: Ejemplar;
}
