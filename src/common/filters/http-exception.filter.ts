import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { Request, Response } from 'express';

@Catch()
export class HttpExceptionFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    let status =
      exception instanceof HttpException
        ? exception.getStatus()
        : HttpStatus.INTERNAL_SERVER_ERROR;

    let message = 'Error interno del servidor';
    let errors = null;

    // Mostrar más detalles si es posible
    if (exception instanceof HttpException) {
      const exceptionResponse = exception.getResponse();
      message = exception.message;

      // Si la excepción tiene detalles adicionales
      if (typeof exceptionResponse === 'object' && exceptionResponse !== null) {
        if ('message' in exceptionResponse) {
          // Si tiene un array de mensajes detallados
          if (Array.isArray(exceptionResponse['message'])) {
            errors = exceptionResponse['message'];
            message = 'Errores de validación';
          } else if (typeof exceptionResponse['message'] === 'string') {
            message = exceptionResponse['message'];
          }
        }
      }
    } else if (exception instanceof Error) {
      message = exception.message;

      // Registro detallado para debug
      console.error('Error detallado:', exception.stack);
    }

    // Manejo especial para errores de Oracle (detectar por código)
    const errorCode = exception['code'] || exception['errorNum'];
    if (errorCode) {
      // ... (tu manejo existente de códigos de error Oracle)
    }

    // Estructura de respuesta mejorada
    const responseBody = {
      statusCode: status,
      timestamp: new Date().toISOString(),
      path: request.url,
      message,
      errors, // Incluir detalles de validación si están disponibles
    };

    // Filtrar propiedades nulas
    Object.keys(responseBody).forEach(
      (key) => responseBody[key] === null && delete responseBody[key],
    );

    response.status(status).json(responseBody);
  }
}
