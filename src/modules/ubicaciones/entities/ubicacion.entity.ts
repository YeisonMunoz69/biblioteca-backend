import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity({ name: 'Ubicaciones' })
export class Ubicacion {
  @PrimaryGeneratedColumn({ name: 'ubicacion_id' })
  id: number;

  @Column({ name: 'edificio', length: 50 })
  edificio: string;

  @Column({ name: 'piso', length: 20, nullable: true })
  piso: string;

  @Column({ name: 'seccion', length: 50, nullable: true })
  seccion: string;

  @Column({ name: 'estanteria', length: 50, nullable: true })
  estanteria: string;

  @Column({ name: 'descripcion', type: 'clob', nullable: true })
  descripcion: string;
}
