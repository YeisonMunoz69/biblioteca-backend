import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { databaseConfig } from './config/database.config';

// Importar todos los módulos
import { UsuarioModule } from './modules/usuarios/usuario.module';
import { EditorialModule } from './modules/editoriales/editorial.module';
import { AutorModule } from './modules/autores/autor.module';
import { LibroModule } from './modules/libros/libro.module';
import { CategoriaModule } from './modules/categorias/categoria.module';
import { UbicacionModule } from './modules/ubicaciones/ubicacion.module';
import { EjemplarModule } from './modules/ejemplares/ejemplar.module';
import { PrestamoModule } from './modules/prestamos/prestamo.module';
import { HistorialPrestamoModule } from './modules/historial-prestamos/historial-prestamo.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRoot(databaseConfig),
    UsuarioModule,
    EditorialModule,
    AutorModule,
    LibroModule,
    CategoriaModule,
    UbicacionModule,
    EjemplarModule,
    PrestamoModule,
    HistorialPrestamoModule,
  ],
})
export class AppModule {}
