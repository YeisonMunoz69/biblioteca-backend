"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.HttpExceptionFilter = void 0;
const common_1 = require("@nestjs/common");
let HttpExceptionFilter = class HttpExceptionFilter {
    catch(exception, host) {
        const ctx = host.switchToHttp();
        const response = ctx.getResponse();
        const request = ctx.getRequest();
        let status = exception instanceof common_1.HttpException
            ? exception.getStatus()
            : common_1.HttpStatus.INTERNAL_SERVER_ERROR;
        let message = 'Error interno del servidor';
        let errors = null;
        if (exception instanceof common_1.HttpException) {
            const exceptionResponse = exception.getResponse();
            message = exception.message;
            if (typeof exceptionResponse === 'object' && exceptionResponse !== null) {
                if ('message' in exceptionResponse) {
                    if (Array.isArray(exceptionResponse['message'])) {
                        errors = exceptionResponse['message'];
                        message = 'Errores de validación';
                    }
                    else if (typeof exceptionResponse['message'] === 'string') {
                        message = exceptionResponse['message'];
                    }
                }
            }
        }
        else if (exception instanceof Error) {
            message = exception.message;
            console.error('Error detallado:', exception.stack);
        }
        const errorCode = exception['code'] || exception['errorNum'];
        if (errorCode) {
        }
        const responseBody = {
            statusCode: status,
            timestamp: new Date().toISOString(),
            path: request.url,
            message,
            errors,
        };
        Object.keys(responseBody).forEach((key) => responseBody[key] === null && delete responseBody[key]);
        response.status(status).json(responseBody);
    }
};
exports.HttpExceptionFilter = HttpExceptionFilter;
exports.HttpExceptionFilter = HttpExceptionFilter = __decorate([
    (0, common_1.Catch)()
], HttpExceptionFilter);
//# sourceMappingURL=http-exception.filter.js.map