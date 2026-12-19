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
import { UbicacionService } from './ubicacion.service';
import { CreateUbicacionDto } from './dto/create-ubicacion.dto';
import { UpdateUbicacionDto } from './dto/update-ubicacion.dto';
import { Ubicacion } from './entities/ubicacion.entity';
import { UbicacionReadModel } from './read-models/ubicacion.read-model';

@Controller('ubicaciones')
export class UbicacionController {
  constructor(
    private readonly ubicacionService: UbicacionService,
    private readonly ubicacionReadModel: UbicacionReadModel,
  ) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(
    @Body() createUbicacionDto: CreateUbicacionDto,
  ): Promise<Ubicacion> {
    return this.ubicacionService.create(createUbicacionDto);
  }

  @Get()
  async findAll(
    @Query('edificio') edificio?: string,
    @Query('piso') piso?: string,
    @Query('seccion') seccion?: string,
  ): Promise<Ubicacion[]> {
    if (edificio) {
      return this.ubicacionService.findByEdificio(edificio);
    }

    if (piso) {
      return this.ubicacionService.findByPiso(piso);
    }

    if (seccion) {
      return this.ubicacionService.findBySeccion(seccion);
    }

    return this.ubicacionService.findAll();
  }

  @Get('search')
  async search(@Query('q') query: string): Promise<any[]> {
    return this.ubicacionService.search(query);
  }

  @Get('mas-ejemplares')
  async getUbicacionesConMasEjemplares(
    @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number,
  ): Promise<any[]> {
    return this.ubicacionService.getUbicacionesConMasEjemplares(limit);
  }

  @Get('mas-disponibilidad')
  async getUbicacionesConMasDisponibilidad(): Promise<any[]> {
    return this.ubicacionService.getUbicacionesConMasDisponibilidad();
  }

  @Get('estadisticas-por-edificio')
  async getEstadisticasPorEdificio(): Promise<any[]> {
    return this.ubicacionService.getEstadisticasPorEdificio();
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<Ubicacion> {
    return this.ubicacionService.findOne(id);
  }

  @Patch(':id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateUbicacionDto: UpdateUbicacionDto,
  ): Promise<Ubicacion> {
    return this.ubicacionService.update(id, updateUbicacionDto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return this.ubicacionService.remove(id);
  }
}
