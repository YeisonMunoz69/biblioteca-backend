import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Prestamo } from './entities/prestamo.entity';
import { PrestamoController } from './prestamo.controller';
import { PrestamoService } from './prestamo.service';
import { PrestamoRepository } from './repositories/prestamo.repository';
import { EjemplarRepository } from '../ejemplares/repositories/ejemplar.repository';
import { EjemplarModule } from '../ejemplares/ejemplar.module';
import { UsuarioRepository } from '../usuarios/repositories/usuario.repository';

@Module({
  imports: [TypeOrmModule.forFeature([Prestamo]), EjemplarModule],
  controllers: [PrestamoController],
  providers: [
    PrestamoService,
    PrestamoRepository,
    EjemplarRepository,
    UsuarioRepository,
  ],
  exports: [PrestamoService, PrestamoRepository],
})
export class PrestamoModule {}
