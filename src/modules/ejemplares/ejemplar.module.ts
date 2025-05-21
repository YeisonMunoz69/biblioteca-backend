import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Ejemplar } from './entities/ejemplar.entity';
import { EjemplarController } from './ejemplar.controller';
import { EjemplarService } from './ejemplar.service';
import { EjemplarRepository } from './repositories/ejemplar.repository';

@Module({
  imports: [TypeOrmModule.forFeature([Ejemplar])],
  controllers: [EjemplarController],
  providers: [EjemplarService, EjemplarRepository],
  exports: [EjemplarService, EjemplarRepository],
})
export class EjemplarModule {}
