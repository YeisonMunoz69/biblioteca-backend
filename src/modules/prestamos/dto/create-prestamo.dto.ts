import {
  IsNotEmpty,
  IsOptional,
  IsNumber,
  IsISO8601,
  IsEnum,
} from 'class-validator';
import { Type } from 'class-transformer';

export class CreatePrestamoDto {
  @IsNumber()
  @IsNotEmpty()
  @Type(() => Number)
  usuarioId: number;

  @IsNumber()
  @IsNotEmpty()
  @Type(() => Number)
  ejemplarId: number;

  @IsOptional()
  @IsISO8601(
    { strict: false },
    { message: 'La fecha debe estar en formato ISO (YYYY-MM-DD)' },
  )
  fechaPrestamo?: string;

  @IsOptional()
  @IsISO8601(
    { strict: false },
    { message: 'La fecha debe estar en formato ISO (YYYY-MM-DD)' },
  )
  fechaDevolucionPrevista?: string;
  @IsOptional()
  @IsEnum(['activo', 'atrasado', 'devuelto'], {
    message: 'El estado debe ser: activo, atrasado o devuelto',
  })
  estado?: string;
}
