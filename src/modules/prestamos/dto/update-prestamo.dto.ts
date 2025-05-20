import { PartialType } from '@nestjs/mapped-types';
import { CreatePrestamoDto } from './create-prestamo.dto';
import { IsOptional, IsISO8601 } from 'class-validator';

export class UpdatePrestamoDto extends PartialType(CreatePrestamoDto) {
  @IsOptional()
  @IsISO8601(
    { strict: true },
    { message: 'La fecha debe estar en formato ISO (YYYY-MM-DD)' },
  )
  fechaDevolucionReal?: string;
}
