"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SyncLoggerService = void 0;
const common_1 = require("@nestjs/common");
const fs = require("fs");
const path = require("path");
let SyncLoggerService = class SyncLoggerService {
    constructor() {
        this.logDir = path.join(process.cwd(), 'logs');
        if (!fs.existsSync(this.logDir)) {
            fs.mkdirSync(this.logDir, { recursive: true });
        }
    }
    logSyncError(entity, id, error) {
        const timestamp = new Date().toISOString();
        const errorMessage = error instanceof Error ? error.message : String(error);
        const logEntry = `[${timestamp}] [${entity}] [ID: ${id}] ERROR: ${errorMessage}\n`;
        console.error(logEntry);
        fs.appendFileSync(path.join(this.logDir, `sync-errors-${this.getDateString()}.log`), logEntry, 'utf8');
    }
    logSyncWarning(entity, id, message) {
        const timestamp = new Date().toISOString();
        const logEntry = `[${timestamp}] [${entity}] [ID: ${id}] WARNING: ${message}\n`;
        console.warn(logEntry);
        fs.appendFileSync(path.join(this.logDir, `sync-warnings-${this.getDateString()}.log`), logEntry, 'utf8');
    }
    logSyncSummary(entity, total, success, failed) {
        const timestamp = new Date().toISOString();
        const logEntry = `[${timestamp}] [${entity}] SUMMARY: Total: ${total}, Success: ${success}, Failed: ${failed}\n`;
        console.log(logEntry);
        fs.appendFileSync(path.join(this.logDir, `sync-summary-${this.getDateString()}.log`), logEntry, 'utf8');
    }
    getDateString() {
        const now = new Date();
        return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
    }
};
exports.SyncLoggerService = SyncLoggerService;
exports.SyncLoggerService = SyncLoggerService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [])
], SyncLoggerService);
//# sourceMappingURL=sync-logger.service.js.map