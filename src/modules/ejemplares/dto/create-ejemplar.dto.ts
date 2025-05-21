import {
  IsNotEmpty,
  IsOptional,
  IsNumber,
  IsEnum,
  IsISO8601,
} from 'class-validator';
import { Type } from 'class-transformer';

export class CreateEjemplarDto {
  @IsNumber()
  @IsNotEmpty()
  @Type(() => Number)
  libroId: number;

  @IsEnum(['disponible', 'prestado', 'en reparación'], {
    message: 'El estado debe ser: disponible, prestado o en reparación',
  })
  estado: string;

  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  ubicacionId?: number;

  @IsOptional()
  @IsISO8601(
    { strict: true },
    { message: 'La fecha debe estar en formato ISO (YYYY-MM-DD)' },
  )
  @Type(() => Date)
  fechaAdquisicion?: Date;
}
