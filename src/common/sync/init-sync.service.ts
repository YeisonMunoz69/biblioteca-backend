import { Injectable, OnModuleInit, Logger } from '@nestjs/common';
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

@Injectable()
export class InitSyncService implements OnModuleInit {
  private readonly logger = new Logger(InitSyncService.name);
  constructor(
    private readonly syncLogger: SyncLoggerService,
    private readonly usuarioSyncService: UsuarioSyncService,
    private readonly libroSyncService: LibroSyncService,
    private readonly prestamoSyncService: PrestamoSyncService,
    private readonly autorSyncService: AutorSyncService,
    private readonly categoriaSyncService: CategoriaSyncService,
    private readonly editorialSyncService: EditorialSyncService,
    private readonly ejemplarSyncService: EjemplarSyncService,
    private readonly ubicacionSyncService: UbicacionSyncService,
    private readonly historialPrestamoSyncService: HistorialPrestamoSyncService,
    // Agregar más servicios de sincronización aquí a medida que se implementen
  ) {}

  async onModuleInit() {
    // Esperar un momento para asegurarse de que las conexiones a BD estén listas
    setTimeout(async () => {
      this.logger.log('Iniciando sincronización inicial de datos...');

      try {
        // Intentar conectar a MongoDB antes de iniciar la sincronización
        this.logger.log('Verificando conexión a MongoDB...');

        // Sincronizar datos principales con manejo de errores individual
        await this.syncWithErrorHandling('usuarios', () =>
          this.usuarioSyncService.syncAll(),
        );
        await this.syncWithErrorHandling('libros', () =>
          this.libroSyncService.syncAll(),
        );
        await this.syncWithErrorHandling('prestamos', () =>
          this.prestamoSyncService.syncAll(),
        );
        await this.syncWithErrorHandling('autores', () =>
          this.autorSyncService.syncAll(),
        );
        await this.syncWithErrorHandling('categorias', () =>
          this.categoriaSyncService.syncAll(),
        );
        await this.syncWithErrorHandling('editoriales', () =>
          this.editorialSyncService.syncAll(),
        );
        await this.syncWithErrorHandling('ejemplares', () =>
          this.ejemplarSyncService.syncAll(),
        );
        await this.syncWithErrorHandling('ubicaciones', () =>
          this.ubicacionSyncService.syncAll(),
        );
        await this.syncWithErrorHandling('historial-prestamos', () =>
          this.historialPrestamoSyncService.syncAll(),
        );
        // Agregar más sincronizaciones aquí

        this.logger.log('Sincronización inicial completa.');
      } catch (error) {
        this.logger.error(
          'Error crítico durante la sincronización inicial:',
          error,
        );
        // No detener la aplicación por errores de sincronización
      }
    }, 10000); // Aumentar el tiempo de espera a 10 segundos
  }

  private async syncWithErrorHandling(
    entity: string,
    syncFn: () => Promise<any>,
  ): Promise<void> {
    try {
      this.logger.log(`Iniciando sincronización de ${entity}...`);
      await syncFn();
      this.logger.log(`Sincronización de ${entity} completada.`);
    } catch (error) {
      this.logger.error(`Error en sincronización de ${entity}:`, error);
      this.syncLogger.logSyncError(entity, 'all', error);
      // Continuar con la siguiente sincronización
    } finally {
      this.logger.log(`Finalizada sincronización de ${entity}.`);
    }
  }
}
