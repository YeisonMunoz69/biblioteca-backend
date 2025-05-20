import {
  IsNotEmpty,
  IsOptional,
  IsString,
  Length,
  IsUrl,
} from 'class-validator';

export class CreateEditorialDto {
  @IsString()
  @IsNotEmpty()
  @Length(2, 100)
  nombre: string;

  @IsString()
  @IsOptional()
  @Length(2, 50)
  pais?: string;

  @IsUrl(
    { require_protocol: true },
    { message: 'Debe ser una URL válida con protocolo (http:// o https://)' },
  )
  @IsOptional()
  sitioWeb?: string;
}
