import { Entity, Column, PrimaryGeneratedColumn, OneToMany } from 'typeorm';
import { Prestamo } from '../../prestamos/entities/prestamo.entity';

@Entity({ name: 'USUARIOS' })
export class Usuario {
  @PrimaryGeneratedColumn({ name: 'usuario_id' })
  id: number;

  @Column({ name: 'nombre', length: 50 })
  nombre: string;

  @Column({ name: 'apellido', length: 50 })
  apellido: string;

  @Column({ name: 'email', length: 100, unique: true })
  email: string;

  @Column({ name: 'telefono', length: 20, nullable: true })
  telefono: string;

  @Column({ name: 'tipo_usuario', length: 15 })
  tipoUsuario: string;

  @Column({ name: 'fecha_registro', type: 'date' })
  fechaRegistro: Date;

  @OneToMany(() => Prestamo, (prestamo) => prestamo.usuario)
  prestamos: Prestamo[];
}
