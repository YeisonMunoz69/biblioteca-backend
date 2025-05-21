import { Entity, Column, PrimaryGeneratedColumn, OneToMany } from 'typeorm';
import { Libro } from '../../libros/entities/libro.entity';

@Entity({ name: 'EDITORIALES' })
export class Editorial {
  @PrimaryGeneratedColumn({ name: 'EDITORIAL_ID' })
  id: number;

  @Column({ name: 'NOMBRE', length: 100 })
  nombre: string;

  @Column({ name: 'PAIS', length: 50, nullable: true })
  pais: string;

  @Column({ name: 'SITIO_WEB', length: 200, nullable: true })
  sitioWeb: string;

  @OneToMany(() => Libro, (libro) => libro.editorial)
  libros: Libro[];
}
