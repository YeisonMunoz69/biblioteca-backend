import { Injectable } from '@nestjs/common';
import { DataSource, Repository } from 'typeorm';
import { Ubicacion } from '../entities/ubicacion.entity';

@Injectable()
export class UbicacionRepository extends Repository<Ubicacion> {
  constructor(private dataSource: DataSource) {
    super(Ubicacion, dataSource.createEntityManager());
  }

  async findByEdificio(edificio: string): Promise<Ubicacion[]> {
    return this.find({
      where: { edificio: edificio },
    });
  }

  async findByPiso(piso: string): Promise<Ubicacion[]> {
    return this.find({
      where: { piso: piso },
    });
  }

  async findBySeccion(seccion: string): Promise<Ubicacion[]> {
    return this.find({
      where: { seccion: seccion },
    });
  }

  async findByEstanteria(estanteria: string): Promise<Ubicacion[]> {
    return this.find({
      where: { estanteria: estanteria },
    });
  }
}
