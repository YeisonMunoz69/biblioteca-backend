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
import { PrestamoService } from './prestamo.service';
import { CreatePrestamoDto } from './dto/create-prestamo.dto';
import { UpdatePrestamoDto } from './dto/update-prestamo.dto';
import { DevolverPrestamoDto } from './dto/devolver-prestamo.dto';
import { Prestamo } from './entities/prestamo.entity';

@Controller('prestamos')
export class PrestamoController {
  constructor(private readonly prestamoService: PrestamoService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(
    @Body() createPrestamoDto: CreatePrestamoDto,
  ): Promise<Prestamo> {
    return this.prestamoService.create(createPrestamoDto);
  }

  @Get()
  async findAll(
    @Query('usuarioId') usuarioId?: number,
    @Query('ejemplarId') ejemplarId?: number,
    @Query('estado') estado?: string,
  ): Promise<Prestamo[]> {
    if (usuarioId) {
      return this.prestamoService.findByUsuario(usuarioId);
    }

    if (ejemplarId) {
      return this.prestamoService.findByEjemplar(ejemplarId);
    }

    if (estado === 'activo') {
      return this.prestamoService.findPrestamosActivos();
    }

    if (estado === 'atrasado') {
      return this.prestamoService.findPrestamosAtrasados();
    }

    return this.prestamoService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<Prestamo> {
    return this.prestamoService.findOne(id);
  }

  @Get('usuario/:id')
  async findByUsuario(
    @Param('id', ParseIntPipe) id: number,
    @Query('estado') estado?: string,
  ): Promise<Prestamo[]> {
    if (estado === 'activo') {
      return this.prestamoService.findPrestamosActivosByUsuario(id);
    }
    if (estado === 'atrasado') {
      return this.prestamoService.findPrestamosAtrasadosByUsuario(id);
    }
    return this.prestamoService.findByUsuario(id);
  }

  @Get('ejemplar/:id')
  async findByEjemplar(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<Prestamo[]> {
    return this.prestamoService.findByEjemplar(id);
  }

  @Patch(':id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updatePrestamoDto: UpdatePrestamoDto,
  ): Promise<Prestamo> {
    return this.prestamoService.update(id, updatePrestamoDto);
  }

  @Patch(':id/devolver')
  async devolverPrestamo(
    @Param('id', ParseIntPipe) id: number,
    @Body() devolverPrestamoDto: DevolverPrestamoDto,
  ): Promise<Prestamo> {
    return this.prestamoService.devolverPrestamo(id, devolverPrestamoDto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return this.prestamoService.remove(id);
  }
}
