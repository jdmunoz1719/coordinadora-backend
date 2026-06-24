import { ArgumentsHost, Catch, ExceptionFilter, HttpException, HttpStatus, Injectable, Logger } from '@nestjs/common';
import { FastifyReply } from 'fastify';
import { Prisma } from '@prisma/client';
import { ApplicationException } from '../../shared/exceptions/application.exception';
import { DomainException } from '../../shared/exceptions/domain.exception';

@Catch()
@Injectable()
export class GlobalExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(GlobalExceptionFilter.name);

  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<FastifyReply>();

    const { status, body } = this.resolve(exception);

    if (status >= 500) {
      this.logger.error(exception instanceof Error ? exception.message : String(exception), (exception as Error)?.stack);
    }

    response.statusCode = status;
    response.send({ ...body, timestamp: new Date().toISOString() });
  }

  private resolve(exception: unknown): { status: number; body: object } {
    if (exception instanceof HttpException) {
      const status = exception.getStatus();
      const res = exception.getResponse();
      const body = typeof res === 'string' ? { statusCode: status, message: res } : { statusCode: status, ...(res as object) };
      return { status, body };
    }

    if (exception instanceof ApplicationException) {
      return {
        status: HttpStatus.UNPROCESSABLE_ENTITY,
        body: { statusCode: HttpStatus.UNPROCESSABLE_ENTITY, error: exception.code, message: exception.message },
      };
    }

    if (exception instanceof DomainException) {
      return {
        status: HttpStatus.UNPROCESSABLE_ENTITY,
        body: { statusCode: HttpStatus.UNPROCESSABLE_ENTITY, error: exception.code, message: exception.message },
      };
    }

    if (exception instanceof Prisma.PrismaClientKnownRequestError) {
      return this.resolvePrismaError(exception);
    }

    return {
      status: HttpStatus.INTERNAL_SERVER_ERROR,
      body: { statusCode: HttpStatus.INTERNAL_SERVER_ERROR, message: 'Internal server error' },
    };
  }

  private resolvePrismaError(e: Prisma.PrismaClientKnownRequestError): { status: number; body: object } {
    switch (e.code) {
      case 'P2002':
        return {
          status: HttpStatus.CONFLICT,
          body: { statusCode: HttpStatus.CONFLICT, error: 'DUPLICATE_ENTRY', message: `Duplicate value for unique field: ${(e.meta?.target as string[])?.join(', ')}` },
        };
      case 'P2003':
        return {
          status: HttpStatus.UNPROCESSABLE_ENTITY,
          body: { statusCode: HttpStatus.UNPROCESSABLE_ENTITY, error: 'FOREIGN_KEY_VIOLATION', message: `Referenced record not found: ${e.meta?.field_name}` },
        };
      case 'P2025':
        return {
          status: HttpStatus.NOT_FOUND,
          body: { statusCode: HttpStatus.NOT_FOUND, error: 'RECORD_NOT_FOUND', message: 'Record not found' },
        };
      default:
        return {
          status: HttpStatus.INTERNAL_SERVER_ERROR,
          body: { statusCode: HttpStatus.INTERNAL_SERVER_ERROR, message: 'Database error' },
        };
    }
  }
}
