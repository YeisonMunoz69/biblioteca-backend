import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  ManyToOne,
  OneToMany,
  ManyToMany,
  JoinTable,
  JoinColumn,
} from 'typeorm';
import { Editorial } from '../../editoriales/entities/editorial.entity';
import { Autor } from '../../autores/entities/autor.entity';
import { Categoria } from '../../categorias/entities/categoria.entity';
import { Ejemplar } from '../../ejemplares/entities/ejemplar.entity';

@Entity({ name: 'LIBROS' })
export class Libro {
  @PrimaryGeneratedColumn({ name: 'LIBRO_ID' })
  id: number;

  @Column({ name: 'TITULO', length: 200 })
  titulo: string;

  @Column({ name: 'ISBN', length: 20, nullable: true, unique: true })
  isbn: string;

  @Column({
    name: 'ANIO_PUBLICACION',
    type: 'number',
    precision: 4,
    scale: 0,
    nullable: true,
  })
  anioPublicacion: number;

  @Column({ name: 'EDITORIAL_ID', nullable: true })
  editorialId: number;

  @Column({ name: 'IDIOMA', length: 30, nullable: true })
  idioma: string;

  @Column({ name: 'DESCRIPCION', type: 'clob', nullable: true })
  descripcion: string;

  @OneToMany(() => Ejemplar, (ejemplar) => ejemplar.libro)
  ejemplares: Ejemplar[];

  @ManyToOne(() => Editorial)
  @JoinColumn({ name: 'EDITORIAL_ID' })
  editorial: Editorial;

  @ManyToMany(() => Autor, (autor) => autor.libros)
  @JoinTable({
    name: 'LIBROS_AUTORES',
    joinColumn: {
      name: 'LIBRO_ID',
      referencedColumnName: 'id',
    },
    inverseJoinColumn: {
      name: 'AUTOR_ID',
      referencedColumnName: 'id',
    },
  })
  autores: Autor[];

  @ManyToMany(() => Categoria, (categoria) => categoria.libros)
  @JoinTable({
    name: 'LIBROS_CATEGORIAS',
    joinColumn: {
      name: 'LIBRO_ID',
      referencedColumnName: 'id',
    },
    inverseJoinColumn: {
      name: 'CATEGORIA_ID',
      referencedColumnName: 'id',
    },
  })
  categorias: Categoria[];
}
