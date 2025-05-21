import { IsISO8601, IsOptional } from 'class-validator';
import { Type } from 'class-transformer';

export class DevolverPrestamoDto {
  @IsOptional()
  @IsISO8601(
    { strict: true },
    { message: 'La fecha debe estar en formato ISO (YYYY-MM-DD)' },
  )
  @Type(() => Date)
  fechaDevolucionReal?: Date;
}
