import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { Request, Response } from 'express';

@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    const isHttpException = exception instanceof HttpException;
    const status = isHttpException
      ? exception.getStatus()
      : HttpStatus.INTERNAL_SERVER_ERROR;

    const message = isHttpException
      ? (exception.getResponse() as any)?.message || exception.message
      : (exception as any)?.message || 'Internal server error';

    const error = isHttpException
      ? (exception.getResponse() as any)?.error || exception.name
      : 'InternalServerError';

    response.status(status).json({
      message,
      error,
      timestamp: new Date().toISOString(),
      path: request.url,
    });
  }
}
