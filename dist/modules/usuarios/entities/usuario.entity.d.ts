import { Prestamo } from '../../prestamos/entities/prestamo.entity';
export declare class Usuario {
    id: number;
    nombre: string;
    apellido: string;
    email: string;
    telefono: string;
    tipoUsuario: string;
    fechaRegistro: Date;
    prestamos: Prestamo[];
}
