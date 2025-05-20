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
import { Libro } from '../../libros/entities/libro.entity';
import { HistorialPrestamo } from '../../historial-prestamos/entities/historial-prestamo.entity';

@Entity({ name: 'Prestamos' })
export class Prestamo {
  @PrimaryGeneratedColumn({ name: 'prestamo_id' })
  id: number;

  @Column({ name: 'usuario_id' })
  usuarioId: number;

  @Column({ name: 'ejemplar_id' })
  ejemplarId: number;

  @Column({ name: 'fecha_prestamo', type: 'date' })
  fechaPrestamo: Date;

  @Column({ name: 'fecha_devolucion_prevista', type: 'date' })
  fechaDevolucionPrevista: Date;

  @Column({ name: 'fecha_devolucion_real', type: 'date', nullable: true })
  fechaDevolucionReal: Date;

  @Column({ name: 'estado', length: 10 })
  estado: string;

  @OneToMany(() => Libro, (libro) => libro.editorial)
  libros: Libro[];

  @OneToMany(() => HistorialPrestamo, (historial) => historial.prestamo)
  historiales: HistorialPrestamo[];

  @ManyToOne(() => Usuario)
  @JoinColumn({ name: 'usuario_id' })
  usuario: Usuario;

  @ManyToOne(() => Ejemplar)
  @JoinColumn({ name: 'ejemplar_id' })
  ejemplar: Ejemplar;
}
