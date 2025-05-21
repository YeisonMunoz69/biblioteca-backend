import { IsNotEmpty, IsOptional, IsNumber, IsISO8601 } from 'class-validator';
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
    { strict: true },
    { message: 'La fecha debe estar en formato ISO (YYYY-MM-DD)' },
  )
  @Type(() => Date)
  fechaPrestamo?: Date;
}
