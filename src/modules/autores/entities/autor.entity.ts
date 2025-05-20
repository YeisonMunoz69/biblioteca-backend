import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity({ name: 'Autores' })
export class Autor {
  @PrimaryGeneratedColumn({ name: 'autor_id' })
  id: number;

  @Column({ name: 'nombre', length: 50 })
  nombre: string;

  @Column({ name: 'apellido', length: 50 })
  apellido: string;

  @Column({ name: 'nacionalidad', length: 50, nullable: true })
  nacionalidad: string;

  @Column({ name: 'fecha_nacimiento', type: 'date', nullable: true })
  fechaNacimiento: Date;
}
