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

@Entity({ name: 'Categorias' })
export class Categoria {
  @PrimaryGeneratedColumn({ name: 'categoria_id' })
  id: number;

  @Column({ name: 'nombre', length: 100 })
  nombre: string;

  @Column({ name: 'descripcion', type: 'clob', nullable: true })
  descripcion: string;

  @Column({ name: 'categoria_padre_id', nullable: true })
  categoriaPadreId: number;

  @ManyToOne(() => Categoria)
  @JoinColumn({ name: 'categoria_padre_id' })
  categoriaPadre: Categoria;

  @OneToMany(() => Categoria, (categoria) => categoria.categoriaPadre)
  subcategorias: Categoria[];

  @ManyToMany(() => Libro, (libro) => libro.categorias)
  libros: Libro[];
}
