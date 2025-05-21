import {
  IsNotEmpty,
  IsOptional,
  IsString,
  Length,
  IsISO8601,
} from 'class-validator';
import { Type } from 'class-transformer';

export class CreateAutorDto {
  @IsString()
  @IsNotEmpty()
  @Length(2, 50)
  nombre: string;

  @IsString()
  @IsNotEmpty()
  @Length(2, 50)
  apellido: string;

  @IsString()
  @IsOptional()
  @Length(2, 50)
  nacionalidad?: string;

  @IsOptional()
  @IsISO8601(
    { strict: true },
    { message: 'La fecha debe estar en formato ISO (YYYY-MM-DD)' },
  )
  @Type(() => Date)
  fechaNacimiento?: Date;
}
