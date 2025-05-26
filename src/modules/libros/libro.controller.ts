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
  ): Promise<any[]> {
    if (titulo) {
      return this.libroService.findByTitulo(titulo);
    }
    if (idioma) {
      return this.libroService.findByIdioma(idioma);
    }

    return this.libroService.findAll();
  }

  @Get('search')
  async search(@Query('q') query: string): Promise<any[]> {
    return this.libroService.searchLibros(query);
  }

  @Get('disponibles')
  async findLibrosConEjemplaresDisponibles(): Promise<any[]> {
    return this.libroService.findLibrosConEjemplaresDisponibles();
  }

  @Get('populares')
  async findLibrosPopulares(): Promise<any[]> {
    return this.libroService.findLibrosPopulares();
  }

  @Get('isbn/:isbn')
  async findByISBN(@Param('isbn') isbn: string): Promise<any> {
    return this.libroService.findByISBN(isbn);
  }

  @Get('autor/:autorId')
  async findByAutor(
    @Param('autorId', ParseIntPipe) autorId: number,
  ): Promise<any[]> {
    return this.libroService.findByAutor(autorId);
  }

  @Get('categoria/:categoriaId')
  async findByCategoria(
    @Param('categoriaId', ParseIntPipe) categoriaId: number,
  ): Promise<any[]> {
    return this.libroService.findByCategoria(categoriaId);
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<any> {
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
