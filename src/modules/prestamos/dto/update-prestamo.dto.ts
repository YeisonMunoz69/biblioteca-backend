import { PartialType } from '@nestjs/mapped-types';
import { CreatePrestamoDto } from './create-prestamo.dto';
import { IsOptional, IsISO8601, IsEnum } from 'class-validator';

export class UpdatePrestamoDto extends PartialType(CreatePrestamoDto) {
  @IsOptional()
  @IsISO8601(
    { strict: false },
    { message: 'La fecha debe estar en formato ISO (YYYY-MM-DD)' },
  )
  fechaDevolucionReal?: string;

  @IsOptional()
  @IsEnum(['activo', 'atrasado', 'devuelto'], {
    message: 'El estado debe ser: activo, atrasado o devuelto',
  })
  estado?: string;
}
