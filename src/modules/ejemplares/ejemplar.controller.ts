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
import { EjemplarService } from './ejemplar.service';
import { CreateEjemplarDto } from './dto/create-ejemplar.dto';
import { UpdateEjemplarDto } from './dto/update-ejemplar.dto';
import { Ejemplar } from './entities/ejemplar.entity';

@Controller('ejemplares')
export class EjemplarController {
  constructor(private readonly ejemplarService: EjemplarService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(
    @Body() createEjemplarDto: CreateEjemplarDto,
  ): Promise<Ejemplar> {
    return this.ejemplarService.create(createEjemplarDto);
  }

  @Get()
  async findAll(
    @Query('libroId') libroId?: number,
    @Query('estado') estado?: string,
  ): Promise<Ejemplar[]> {
    if (libroId && estado === 'disponible') {
      return this.ejemplarService.findDisponiblesByLibro(libroId);
    }

    if (libroId) {
      return this.ejemplarService.findByLibro(libroId);
    }

    if (estado) {
      return this.ejemplarService.findByEstado(estado);
    }

    return this.ejemplarService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<Ejemplar> {
    return this.ejemplarService.findOne(id);
  }

  @Get('libro/:id')
  async findByLibro(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<Ejemplar[]> {
    return this.ejemplarService.findByLibro(id);
  }

  @Patch(':id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateEjemplarDto: UpdateEjemplarDto,
  ): Promise<Ejemplar> {
    return this.ejemplarService.update(id, updateEjemplarDto);
  }

  @Patch(':id/estado/:estado')
  async cambiarEstado(
    @Param('id', ParseIntPipe) id: number,
    @Param('estado') estado: string,
  ): Promise<Ejemplar> {
    return this.ejemplarService.cambiarEstado(id, estado);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return this.ejemplarService.remove(id);
  }
}
