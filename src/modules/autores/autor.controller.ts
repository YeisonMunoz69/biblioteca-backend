import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  DefaultValuePipe,
  ParseIntPipe,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { AutorService } from './autor.service';
import { CreateAutorDto } from './dto/create-autor.dto';
import { UpdateAutorDto } from './dto/update-autor.dto';
import { Autor } from './entities/autor.entity';
import { AutorReadModel } from './read-models/autor.read-model';

@Controller('autores')
export class AutorController {
  constructor(
    private readonly autorService: AutorService,
    private readonly autorReadModel: AutorReadModel,
  ) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createAutorDto: CreateAutorDto): Promise<Autor> {
    console.log('Datos recibidos:', JSON.stringify(createAutorDto));
    try {
      return await this.autorService.create(createAutorDto);
    } catch (error) {
      console.error('Error al crear autor:', error);
      throw error;
    }
  }

  @Get()
  async findAll(
    @Query('nombre') nombre?: string,
    @Query('apellido') apellido?: string,
    @Query('nacionalidad') nacionalidad?: string,
  ): Promise<Autor[]> {
    if (nombre && apellido) {
      return this.autorService.findByNombre(nombre, apellido);
    }

    if (nacionalidad) {
      return this.autorService.findByNacionalidad(nacionalidad);
    }

    return this.autorService.findAll();
  }

  @Get('con-libros')
  async findWithLibros(): Promise<Autor[]> {
    return this.autorService.findWithLibros();
  }

  @Get('search')
  async search(@Query('q') query: string): Promise<any[]> {
    return this.autorReadModel.search(query);
  }

  @Get('top')
  async getTopAutores(
    @Query('limit', new DefaultValuePipe(5), ParseIntPipe) limit: number,
  ): Promise<any[]> {
    return this.autorReadModel.getTopAutores(limit);
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<Autor> {
    return this.autorService.findOne(id);
  }

  @Patch(':id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateAutorDto: UpdateAutorDto,
  ): Promise<Autor> {
    return this.autorService.update(id, updateAutorDto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return this.autorService.remove(id);
  }
}
