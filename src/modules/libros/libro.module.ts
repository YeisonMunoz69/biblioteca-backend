import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Libro } from './entities/libro.entity';
import { LibroController } from './libro.controller';
import { LibroService } from './libro.service';
import { LibroRepository } from './repositories/libro.repository';

@Module({
  imports: [TypeOrmModule.forFeature([Libro])],
  controllers: [LibroController],
  providers: [LibroService, LibroRepository],
  exports: [LibroService, LibroRepository],
})
export class LibroModule {}
