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
import { UbicacionService } from './ubicacion.service';
import { CreateUbicacionDto } from './dto/create-ubicacion.dto';
import { UpdateUbicacionDto } from './dto/update-ubicacion.dto';
import { Ubicacion } from './entities/ubicacion.entity';

@Controller('ubicaciones')
export class UbicacionController {
  constructor(private readonly ubicacionService: UbicacionService) {}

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
