import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Libro } from '../../libros/entities/libro.entity';
import { Ubicacion } from '../../ubicaciones/entities/ubicacion.entity';

@Entity({ name: 'EJEMPLARES' })
export class Ejemplar {
  @PrimaryGeneratedColumn({ name: 'EJEMPLAR_ID' })
  id: number;

  @Column({ name: 'LIBRO_ID' })
  libroId: number;

  @Column({ name: 'ESTADO', length: 15 })
  estado: string;

  @Column({ name: 'UBICACION_ID', nullable: true })
  ubicacionId: number;

  @Column({ name: 'FECHA_ADQUISICION', type: 'date', nullable: true })
  fechaAdquisicion: Date;

  @ManyToOne(() => Libro)
  @JoinColumn({ name: 'LIBRO_ID' })
  libro: Libro;

  @ManyToOne(() => Ubicacion)
  @JoinColumn({ name: 'UBICACION_ID' })
  ubicacion: Ubicacion;
}
