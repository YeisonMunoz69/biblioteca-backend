import { Module } from '@nestjs/common';
import { InitSyncService } from './init-sync.service';
import { UsuarioModule } from '../../modules/usuarios/usuario.module';
import { LibroModule } from '../../modules/libros/libro.module';
import { PrestamoModule } from '../../modules/prestamos/prestamo.module';
import { AutorModule } from '../../modules/autores/autor.module';
import { CategoriaModule } from '../../modules/categorias/categoria.module';
import { EditorialModule } from '../../modules/editoriales/editorial.module';
import { EjemplarModule } from '../../modules/ejemplares/ejemplar.module';
import { UbicacionModule } from '../../modules/ubicaciones/ubicacion.module';
import { HistorialPrestamoModule } from '../../modules/historial-prestamos/historial-prestamo.module';
import { CommonModule } from '../common.module';

@Module({
  imports: [
    UsuarioModule,
    LibroModule,
    PrestamoModule,
    AutorModule,
    CategoriaModule,
    EditorialModule,
    EjemplarModule,
    HistorialPrestamoModule,
    UbicacionModule,
    CommonModule, // Importar el módulo común para usar servicios compartidos
    // Agregar más módulos aquí a medida que se implementen
  ],
  providers: [InitSyncService],
  exports: [InitSyncService],
})
export class SyncModule {}
