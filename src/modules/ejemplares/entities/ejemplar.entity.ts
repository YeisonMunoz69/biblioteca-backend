import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Libro } from '../../libros/entities/libro.entity';
import { Ubicacion } from '../../ubicaciones/entities/ubicacion.entity';

@Entity({ name: 'Ejemplares' })
export class Ejemplar {
  @PrimaryGeneratedColumn({ name: 'ejemplar_id' })
  id: number;

  @Column({ name: 'libro_id' })
  libroId: number;

  @Column({ name: 'estado', length: 15 })
  estado: string;

  @Column({ name: 'ubicacion_id', nullable: true })
  ubicacionId: number;

  @Column({ name: 'fecha_adquisicion', type: 'date', nullable: true })
  fechaAdquisicion: Date;

  @ManyToOne(() => Libro)
  @JoinColumn({ name: 'libro_id' })
  libro: Libro;

  @ManyToOne(() => Ubicacion)
  @JoinColumn({ name: 'ubicacion_id' })
  ubicacion: Ubicacion;
}
