import { Entity, Column, PrimaryGeneratedColumn, OneToMany } from 'typeorm';
import { Ejemplar } from '../../ejemplares/entities/ejemplar.entity';

@Entity({ name: 'UBICACIONES' })
export class Ubicacion {
  @PrimaryGeneratedColumn({ name: 'UBICACION_ID' })
  id: number;

  @Column({ name: 'EDIFICIO', length: 50 })
  edificio: string;

  @Column({ name: 'PISO', length: 20, nullable: true })
  piso: string;

  @Column({ name: 'SECCION', length: 50, nullable: true })
  seccion: string;

  @Column({ name: 'ESTANTERIA', length: 50, nullable: true })
  estanteria: string;

  @Column({ name: 'DESCRIPCION', type: 'clob', nullable: true })
  descripcion: string;

  @OneToMany(() => Ejemplar, (ejemplar) => ejemplar.ubicacion)
  ejemplares: Ejemplar[];
}
