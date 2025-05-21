import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Autor } from './entities/autor.entity';
import { AutorController } from './autor.controller';
import { AutorService } from './autor.service';
import { AutorRepository } from './repositories/autor.repository';

@Module({
  imports: [TypeOrmModule.forFeature([Autor])],
  controllers: [AutorController],
  providers: [AutorService, AutorRepository],
  exports: [AutorService, AutorRepository],
})
export class AutorModule {}
