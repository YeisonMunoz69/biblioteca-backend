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

@Entity({ name: 'Libros' })
export class Libro {
  @PrimaryGeneratedColumn({ name: 'libro_id' })
  id: number;

  @Column({ name: 'titulo', length: 200 })
  titulo: string;

  @Column({ name: 'isbn', length: 20, nullable: true, unique: true })
  isbn: string;

  @Column({
    name: 'anio_publicacion',
    type: 'number',
    precision: 4,
    scale: 0,
    nullable: true,
  })
  anioPublicacion: number;

  @Column({ name: 'editorial_id', nullable: true })
  editorialId: number;

  @Column({ name: 'idioma', length: 30, nullable: true })
  idioma: string;

  @Column({ name: 'descripcion', type: 'clob', nullable: true })
  descripcion: string;

  @OneToMany(() => Ejemplar, (ejemplar) => ejemplar.libro)
  ejemplares: Ejemplar[];

  @ManyToOne(() => Editorial)
  @JoinColumn({ name: 'editorial_id' })
  editorial: Editorial;

  @ManyToMany(() => Autor)
  @JoinTable({
    name: 'Libros_Autores',
    joinColumn: {
      name: 'libro_id',
      referencedColumnName: 'id',
    },
    inverseJoinColumn: {
      name: 'autor_id',
      referencedColumnName: 'id',
    },
  })
  autores: Autor[];

  @ManyToMany(() => Categoria)
  @JoinTable({
    name: 'Libros_Categorias',
    joinColumn: {
      name: 'libro_id',
      referencedColumnName: 'id',
    },
    inverseJoinColumn: {
      name: 'categoria_id',
      referencedColumnName: 'id',
    },
  })
  categorias: Categoria[];
}
