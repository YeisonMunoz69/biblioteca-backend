import {
  IsNotEmpty,
  IsOptional,
  IsString,
  Length,
  IsNumber,
  Min,
  Max,
  IsArray,
  IsISBN,
} from 'class-validator';
import { Type } from 'class-transformer';

export class CreateLibroDto {
  @IsString()
  @IsNotEmpty()
  @Length(1, 200)
  titulo: string;

  @IsNotEmpty()
  @IsISBN(undefined, { message: 'El ISBN debe ser válido (ISBN-10 o ISBN-13)' })
  isbn?: string;

  @IsOptional()
  @IsNumber()
  @Min(1000)
  @Max(9999)
  @Type(() => Number)
  anioPublicacion?: number;

  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  editorialId?: number;

  @IsOptional()
  @IsString()
  @Length(2, 30)
  idioma?: string;

  @IsOptional()
  @IsString()
  descripcion?: string;

  @IsOptional()
  @IsArray()
  @Type(() => Number)
  autoresIds?: number[];

  @IsOptional()
  @IsArray()
  @Type(() => Number)
  categoriasIds?: number[];
}
