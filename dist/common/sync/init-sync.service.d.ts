import { OnModuleInit } from '@nestjs/common';
import { UsuarioSyncService } from '../../modules/usuarios/sync/usuario.sync.service';
import { LibroSyncService } from '../../modules/libros/sync/libro.sync.service';
import { PrestamoSyncService } from '../../modules/prestamos/sync/prestamo.sync.service';
import { AutorSyncService } from '../../modules/autores/sync/autor.sync.service';
import { CategoriaSyncService } from '../../modules/categorias/sync/categoria.sync.service';
import { EditorialSyncService } from '../../modules/editoriales/sync/editorial.sync.service';
import { EjemplarSyncService } from '../../modules/ejemplares/sync/ejemplar.sync.service';
import { UbicacionSyncService } from '../../modules/ubicaciones/sync/ubicacion.sync.service';
import { HistorialPrestamoSyncService } from '../../modules/historial-prestamos/sync/historial-prestamo.sync.service';
import { SyncLoggerService } from '../services/sync-logger.service';
export declare class InitSyncService implements OnModuleInit {
    private readonly syncLogger;
    private readonly usuarioSyncService;
    private readonly libroSyncService;
    private readonly prestamoSyncService;
    private readonly autorSyncService;
    private readonly categoriaSyncService;
    private readonly editorialSyncService;
    private readonly ejemplarSyncService;
    private readonly ubicacionSyncService;
    private readonly historialPrestamoSyncService;
    private readonly logger;
    constructor(syncLogger: SyncLoggerService, usuarioSyncService: UsuarioSyncService, libroSyncService: LibroSyncService, prestamoSyncService: PrestamoSyncService, autorSyncService: AutorSyncService, categoriaSyncService: CategoriaSyncService, editorialSyncService: EditorialSyncService, ejemplarSyncService: EjemplarSyncService, ubicacionSyncService: UbicacionSyncService, historialPrestamoSyncService: HistorialPrestamoSyncService);
    onModuleInit(): Promise<void>;
    private syncWithErrorHandling;
}
