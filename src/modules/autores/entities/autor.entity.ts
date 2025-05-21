import { Entity, Column, PrimaryGeneratedColumn, ManyToMany } from 'typeorm';
import { Libro } from '../../libros/entities/libro.entity';

@Entity({ name: 'AUTORES' })
export class Autor {
  @PrimaryGeneratedColumn({ name: 'AUTOR_ID' })
  id: number;

  @Column({ name: 'NOMBRE', length: 50 })
  nombre: string;

  @Column({ name: 'APELLIDO', length: 50 })
  apellido: string;

  @Column({ name: 'NACIONALIDAD', length: 50, nullable: true })
  nacionalidad: string;

  @Column({ name: 'FECHA_NACIMIENTO', type: 'date', nullable: true })
  fechaNacimiento: Date;

  @ManyToMany(() => Libro, (libro) => libro.autores)
  libros: Libro[];
}
