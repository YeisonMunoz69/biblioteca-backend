import { Injectable } from '@nestjs/common';
import * as fs from 'fs';
import * as path from 'path';

@Injectable()
export class SyncLoggerService {
  private logDir: string;

  constructor() {
    this.logDir = path.join(process.cwd(), 'logs');

    // Crear directorio de logs si no existe
    if (!fs.existsSync(this.logDir)) {
      fs.mkdirSync(this.logDir, { recursive: true });
    }
  }

  /**
   * Registra un error de sincronización
   */
  logSyncError(entity: string, id: any, error: any): void {
    const timestamp = new Date().toISOString();
    const errorMessage = error instanceof Error ? error.message : String(error);
    const logEntry = `[${timestamp}] [${entity}] [ID: ${id}] ERROR: ${errorMessage}\n`;

    // Registrar en consola
    console.error(logEntry);

    // Registrar en archivo
    fs.appendFileSync(
      path.join(this.logDir, `sync-errors-${this.getDateString()}.log`),
      logEntry,
      'utf8',
    );
  }

  /**
   * Registra una advertencia de sincronización
   */
  logSyncWarning(entity: string, id: any, message: string): void {
    const timestamp = new Date().toISOString();
    const logEntry = `[${timestamp}] [${entity}] [ID: ${id}] WARNING: ${message}\n`;

    // Registrar en consola
    console.warn(logEntry);

    // Registrar en archivo
    fs.appendFileSync(
      path.join(this.logDir, `sync-warnings-${this.getDateString()}.log`),
      logEntry,
      'utf8',
    );
  }

  /**
   * Registra un resumen de sincronización
   */
  logSyncSummary(
    entity: string,
    total: number,
    success: number,
    failed: number,
  ): void {
    const timestamp = new Date().toISOString();
    const logEntry = `[${timestamp}] [${entity}] SUMMARY: Total: ${total}, Success: ${success}, Failed: ${failed}\n`;

    // Registrar en consola
    console.log(logEntry);

    // Registrar en archivo
    fs.appendFileSync(
      path.join(this.logDir, `sync-summary-${this.getDateString()}.log`),
      logEntry,
      'utf8',
    );
  }

  private getDateString(): string {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
  }
}
