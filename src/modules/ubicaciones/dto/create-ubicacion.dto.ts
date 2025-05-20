import { IsNotEmpty, IsOptional, IsString, Length } from 'class-validator';

export class CreateUbicacionDto {
  @IsString()
  @IsNotEmpty()
  @Length(2, 50)
  edificio: string;

  @IsOptional()
  @IsString()
  @Length(1, 20)
  piso?: string;

  @IsOptional()
  @IsString()
  @Length(2, 50)
  seccion?: string;

  @IsOptional()
  @IsString()
  @Length(1, 50)
  estanteria?: string;

  @IsOptional()
  @IsString()
  descripcion?: string;
}
