import {
  IsEmail,
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
  Length,
} from 'class-validator';

export class CreateUsuarioDto {
  @IsString()
  @IsNotEmpty()
  @Length(2, 50)
  nombre: string;

  @IsString()
  @IsNotEmpty()
  @Length(2, 50)
  apellido: string;

  @IsEmail()
  @IsNotEmpty()
  email: string;

  @IsString()
  @IsOptional()
  @Length(6, 20)
  telefono?: string;

  @IsEnum(['estudiante', 'profesor', 'administrativo'], {
    message:
      'El tipo de usuario debe ser estudiante, profesor o administrativo',
  })
  tipoUsuario: string;
}
