import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import pino from 'pino';

/**
 * LoggerService: Logger estructurado con Pino.
 * Uso en toda la aplicación para logging consistente.
 */
@Injectable()
export class LoggerService {
  private logger: pino.Logger;

  constructor(private configService: ConfigService) {
    const level = this.configService.get('LOG_LEVEL') || 'info';
    this.logger = pino({
      level,
      transport:
        process.env.NODE_ENV === 'development'
          ? { target: 'pino-pretty', options: { colorize: true } }
          : undefined,
    });
  }

  log(message: string, context?: string): void {
    this.logger.info({ context }, message);
  }

  error(message: string, context?: string, error?: Error): void {
    this.logger.error({ context, error }, message);
  }

  warn(message: string, context?: string): void {
    this.logger.warn({ context }, message);
  }

  debug(message: string, context?: string): void {
    this.logger.debug({ context }, message);
  }
}
