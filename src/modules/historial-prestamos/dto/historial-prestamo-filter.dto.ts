import { IsOptional, IsNumber, IsISO8601 } from 'class-validator';
import { Type } from 'class-transformer';

export class HistorialPrestamoFilterDto {
  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  prestamoId?: number;

  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  usuarioId?: number;

  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  ejemplarId?: number;

  @IsOptional()
  @IsISO8601(
    { strict: true },
    { message: 'La fecha debe estar en formato ISO (YYYY-MM-DD)' },
  )
  fechaDesde?: string;

  @IsOptional()
  @IsISO8601(
    { strict: true },
    { message: 'La fecha debe estar en formato ISO (YYYY-MM-DD)' },
  )
  fechaHasta?: string;
}
