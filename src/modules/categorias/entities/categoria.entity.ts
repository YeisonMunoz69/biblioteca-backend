import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  ManyToOne,
  OneToMany,
  JoinColumn,
  ManyToMany,
} from 'typeorm';
import { Libro } from '../../libros/entities/libro.entity';

@Entity({ name: 'CATEGORIAS' })
export class Categoria {
  @PrimaryGeneratedColumn({ name: 'CATEGORIA_ID' })
  id: number;

  @Column({ name: 'NOMBRE', length: 100 })
  nombre: string;

  @Column({ name: 'DESCRIPCION', type: 'clob', nullable: true })
  descripcion: string;

  @Column({ name: 'CATEGORIA_PADRE_ID', nullable: true })
  categoriaPadreId: number;

  @ManyToOne(() => Categoria)
  @JoinColumn({ name: 'CATEGORIA_PADRE_ID' })
  categoriaPadre: Categoria;

  @OneToMany(() => Categoria, (categoria) => categoria.categoriaPadre)
  subcategorias: Categoria[];

  @ManyToMany(() => Libro, (libro) => libro.categorias)
  libros: Libro[];
}
