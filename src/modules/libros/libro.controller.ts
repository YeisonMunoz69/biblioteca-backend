import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  ParseIntPipe,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { LibroService } from './libro.service';
import { CreateLibroDto } from './dto/create-libro.dto';
import { UpdateLibroDto } from './dto/update-libro.dto';
import { Libro } from './entities/libro.entity';

@Controller('libros')
export class LibroController {
  constructor(private readonly libroService: LibroService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createLibroDto: CreateLibroDto): Promise<Libro> {
    return this.libroService.create(createLibroDto);
  }

  @Get()
  async findAll(
    @Query('titulo') titulo?: string,
    @Query('idioma') idioma?: string,
  ): Promise<Libro[]> {
    if (titulo) {
      return this.libroService.findByTitulo(titulo);
    }
    if (idioma) {
      return this.libroService.findByIdioma(idioma);
    }

    return this.libroService.findAll();
  }

  @Get('isbn/:isbn')
  async findByISBN(@Param('isbn') isbn: string): Promise<Libro> {
    return this.libroService.findByISBN(isbn);
  }

  @Get('autor/:autorId')
  async findByAutor(
    @Param('autorId', ParseIntPipe) autorId: number,
  ): Promise<Libro[]> {
    return this.libroService.findByAutor(autorId);
  }

  @Get('categoria/:categoriaId')
  async findByCategoria(
    @Param('categoriaId', ParseIntPipe) categoriaId: number,
  ): Promise<Libro[]> {
    return this.libroService.findByCategoria(categoriaId);
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<Libro> {
    return this.libroService.findOne(id);
  }

  @Patch(':id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateLibroDto: UpdateLibroDto,
  ): Promise<Libro> {
    return this.libroService.update(id, updateLibroDto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return this.libroService.remove(id);
  }
}
