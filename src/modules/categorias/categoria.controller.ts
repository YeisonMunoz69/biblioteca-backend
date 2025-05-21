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
import { CategoriaService } from './categoria.service';
import { CreateCategoriaDto } from './dto/create-categoria.dto';
import { UpdateCategoriaDto } from './dto/update-categoria.dto';
import { Categoria } from './entities/categoria.entity';

@Controller('categorias')
export class CategoriaController {
  constructor(private readonly categoriaService: CategoriaService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(
    @Body() createCategoriaDto: CreateCategoriaDto,
  ): Promise<Categoria> {
    return this.categoriaService.create(createCategoriaDto);
  }

  @Get()
  async findAll(@Query('nombre') nombre?: string): Promise<Categoria[]> {
    return this.categoriaService.findAll();
  }

  @Get('principales')
  async findCategoriasPrincipales(): Promise<Categoria[]> {
    return this.categoriaService.findCategoriasPrincipales();
  }

  @Get('jerarquia')
  async findWithJerarquia(): Promise<Categoria[]> {
    return this.categoriaService.findWithJerarquia();
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<Categoria> {
    return this.categoriaService.findOne(id);
  }

  @Get(':id/subcategorias')
  async findSubcategorias(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<Categoria[]> {
    return this.categoriaService.findSubcategorias(id);
  }

  @Patch(':id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateCategoriaDto: UpdateCategoriaDto,
  ): Promise<Categoria> {
    return this.categoriaService.update(id, updateCategoriaDto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return this.categoriaService.remove(id);
  }
}
