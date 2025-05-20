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
    if (exception instanceof HttpException) {
      message = exception.message;
    } else if (exception instanceof Error) {
      message = exception.message;
    }

    // Manejo especial para errores de Oracle según los triggers implementados
    const errorCode = exception['code'] || exception['errorNum'];
    if (errorCode) {
      if (errorCode === 'ORA-20001') {
        message = 'No se puede prestar un ejemplar que no está disponible';
        status = HttpStatus.BAD_REQUEST;
      } else if (errorCode === 'ORA-20002') {
        message = 'El usuario ha alcanzado el límite de préstamos permitidos';
        status = HttpStatus.BAD_REQUEST;
      } else if (
        errorCode === 'ORA-20003' ||
        errorCode === 'ORA-20004' ||
        errorCode === 'ORA-20005'
      ) {
        message = 'ISBN no válido';
        status = HttpStatus.BAD_REQUEST;
      } else if (errorCode === 'ORA-20006') {
        message =
          'No se puede eliminar un libro que tiene ejemplares asociados';
        status = HttpStatus.BAD_REQUEST;
      }
    }

    response.status(status).json({
      statusCode: status,
      timestamp: new Date().toISOString(),
      path: request.url,
      message,
    });
  }
}
