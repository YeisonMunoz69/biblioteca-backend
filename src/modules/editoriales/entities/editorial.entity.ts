import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity({ name: 'Editoriales' })
export class Editorial {
  @PrimaryGeneratedColumn({ name: 'editorial_id' })
  id: number;

  @Column({ name: 'nombre', length: 100 })
  nombre: string;

  @Column({ name: 'pais', length: 50, nullable: true })
  pais: string;

  @Column({ name: 'sitio_web', length: 200, nullable: true })
  sitioWeb: string;
}
