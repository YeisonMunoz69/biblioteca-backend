export declare class SyncLoggerService {
    private logDir;
    constructor();
    logSyncError(entity: string, id: any, error: any): void;
    logSyncWarning(entity: string, id: any, message: string): void;
    logSyncSummary(entity: string, total: number, success: number, failed: number): void;
    private getDateString;
}
