import { Controller, Get, Param, Query, ParseIntPipe } from '@nestjs/common';
import { HistorialPrestamoService } from './historial-prestamo.service';
import { HistorialPrestamo } from './entities/historial-prestamo.entity';
import { HistorialPrestamoFilterDto } from './dto/historial-prestamo-filter.dto';

@Controller('historial-prestamos')
export class HistorialPrestamoController {
  constructor(private readonly historialService: HistorialPrestamoService) {}

  @Get()
  async findAll(
    @Query() filterDto: HistorialPrestamoFilterDto,
  ): Promise<HistorialPrestamo[]> {
    if (Object.keys(filterDto).length > 0) {
      return this.historialService.findWithFilters(filterDto);
    }
    return this.historialService.findAll();
  }

  @Get(':id')
  async findOne(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<HistorialPrestamo> {
    return this.historialService.findOne(id);
  }

  @Get('prestamo/:prestamoId')
  async findByPrestamo(
    @Param('prestamoId', ParseIntPipe) prestamoId: number,
  ): Promise<HistorialPrestamo[]> {
    return this.historialService.findByPrestamo(prestamoId);
  }

  @Get('usuario/:usuarioId')
  async findByUsuario(
    @Param('usuarioId', ParseIntPipe) usuarioId: number,
  ): Promise<HistorialPrestamo[]> {
    return this.historialService.findByUsuario(usuarioId);
  }

  @Get('ejemplar/:ejemplarId')
  async findByEjemplar(
    @Param('ejemplarId', ParseIntPipe) ejemplarId: number,
  ): Promise<HistorialPrestamo[]> {
    return this.historialService.findByEjemplar(ejemplarId);
  }
}
