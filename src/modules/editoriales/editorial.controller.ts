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
import { EditorialService } from './editorial.service';
import { CreateEditorialDto } from './dto/create-editorial.dto';
import { UpdateEditorialDto } from './dto/update-editorial.dto';
import { Editorial } from './entities/editorial.entity';

@Controller('editoriales')
export class EditorialController {
  constructor(private readonly editorialService: EditorialService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(
    @Body() createEditorialDto: CreateEditorialDto,
  ): Promise<Editorial> {
    return this.editorialService.create(createEditorialDto);
  }

  @Get()
  async findAll(@Query('nombre') nombre?: string): Promise<Editorial[]> {
    if (nombre) {
      return this.editorialService.findByNombre(nombre);
    }
    return this.editorialService.findAll();
  }

  @Get('con-libros')
  async findWithLibros(): Promise<Editorial[]> {
    return this.editorialService.findWithLibros();
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<Editorial> {
    return this.editorialService.findOne(id);
  }

  @Patch(':id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateEditorialDto: UpdateEditorialDto,
  ): Promise<Editorial> {
    return this.editorialService.update(id, updateEditorialDto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return this.editorialService.remove(id);
  }
}
