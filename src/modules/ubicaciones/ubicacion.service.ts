import { Injectable, NotFoundException } from '@nestjs/common';
import { Ubicacion } from './entities/ubicacion.entity';
import { UbicacionRepository } from './repositories/ubicacion.repository';
import { CreateUbicacionDto } from './dto/create-ubicacion.dto';
import { UpdateUbicacionDto } from './dto/update-ubicacion.dto';

@Injectable()
export class UbicacionService {
  constructor(private ubicacionRepository: UbicacionRepository) {}

  async create(createUbicacionDto: CreateUbicacionDto): Promise<Ubicacion> {
    const ubicacion = this.ubicacionRepository.create(createUbicacionDto);
    return this.ubicacionRepository.save(ubicacion);
  }

  async findAll(): Promise<Ubicacion[]> {
    return this.ubicacionRepository.find();
  }

  async findOne(id: number): Promise<Ubicacion> {
    const ubicacion = await this.ubicacionRepository.findOne({ where: { id } });
    if (!ubicacion) {
      throw new NotFoundException(
        `No se encontró una ubicación con el ID ${id}`,
      );
    }
    return ubicacion;
  }

  async findByEdificio(edificio: string): Promise<Ubicacion[]> {
    return this.ubicacionRepository.findByEdificio(edificio);
  }

  async findByPiso(piso: string): Promise<Ubicacion[]> {
    return this.ubicacionRepository.findByPiso(piso);
  }

  async findBySeccion(seccion: string): Promise<Ubicacion[]> {
    return this.ubicacionRepository.findBySeccion(seccion);
  }

  async update(
    id: number,
    updateUbicacionDto: UpdateUbicacionDto,
  ): Promise<Ubicacion> {
    const ubicacion = await this.findOne(id);
    this.ubicacionRepository.merge(ubicacion, updateUbicacionDto);
    return this.ubicacionRepository.save(ubicacion);
  }

  async remove(id: number): Promise<void> {
    const ubicacion = await this.findOne(id);
    await this.ubicacionRepository.remove(ubicacion);
  }
}
