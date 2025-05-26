import { Module } from '@nestjs/common';
import { SyncLoggerService } from './services/sync-logger.service';

@Module({
  providers: [SyncLoggerService],
  exports: [SyncLoggerService],
})
export class CommonModule {}
