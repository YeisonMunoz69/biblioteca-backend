import { Entity, Column, PrimaryGeneratedColumn, OneToMany } from 'typeorm';
import { Prestamo } from '../../prestamos/entities/prestamo.entity';

@Entity({ name: 'USUARIOS' })
export class Usuario {
  @PrimaryGeneratedColumn({ name: 'USUARIO_ID' })
  id: number;

  @Column({ name: 'NOMBRE', length: 50 })
  nombre: string;

  @Column({ name: 'APELLIDO', length: 50 })
  apellido: string;

  @Column({ name: 'EMAIL', length: 100, unique: true })
  email: string;

  @Column({ name: 'TELEFONO', length: 20, nullable: true })
  telefono: string;

  @Column({ name: 'TIPO_USUARIO', length: 15 })
  tipoUsuario: string;

  @Column({ name: 'FECHA_REGISTRO', type: 'date', nullable: true })
  fechaRegistro: Date;

  @OneToMany(() => Prestamo, (prestamo) => prestamo.usuario)
  prestamos: Prestamo[];
}
