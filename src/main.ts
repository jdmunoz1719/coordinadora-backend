/**
 * main.ts
 *
 * Punto de entrada de la aplicación NestJS.
 * Configura el servidor Fastify y setupea los módulos principales.
 */

import cors from '@fastify/cors';
import helmet from '@fastify/helmet';
import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import {
  FastifyAdapter,
  NestFastifyApplication,
} from '@nestjs/platform-fastify';
import { FastifyIoAdapter } from './shared/adapters/fastify-io.adapter';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module';
import { LoggerService } from './shared/services/logger.service';

/**
 * Bootstrap de la aplicación.
 *
 * Configura:
 * - Fastify como servidor HTTP (más rápido que Express)
 * - Validación global de DTOs
 * - Swagger/OpenAPI
 * - CORS y seguridad (Helmet)
 * - Logger estructurado
 */
async function bootstrap() {
  const app = await NestFactory.create<NestFastifyApplication>(
    AppModule,
    new FastifyAdapter(),
  );

  const logger = app.get(LoggerService);
  app.useWebSocketAdapter(new FastifyIoAdapter(app));

  // ============================================================
  // CONFIGURACIÓN GLOBAL
  // ============================================================

  /**
   * Validación global de DTOs.
   * Todos los payloads se validarán automáticamente.
   */
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: false,
      transform: true,
      transformOptions: {
        enableImplicitConversion: true,
      },
    }),
  );

  // ============================================================
  // SEGURIDAD
  // ============================================================

  /**
   * Helmet para proteger headers HTTP.
   */
  await app.register(helmet, {
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: ["'self'", "'unsafe-inline'"],
        styleSrc: ["'self'", "'unsafe-inline'"],
        imgSrc: ["'self'", 'data:', 'https:'],
      },
    },
  });

  /**
   * CORS con configuración flexible.
   */
  await app.register(cors, {
    origin: process.env.CORS_ORIGIN || 'http://localhost:3001',
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  });

  // ============================================================
  // SWAGGER / OPENAPI
  // ============================================================

  const config = new DocumentBuilder()
    .setTitle('Plataforma de Incidentes y Monitoreo')
    .setDescription(
      'API de Gestión de Incidentes Operacionales - Documento interactivo en /api/docs',
    )
    .setVersion('1.0.0')
    .addBearerAuth(
      {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        description: 'Token JWT para autenticación',
      },
      'bearer',
    )
    .addServer(process.env.API_URL || 'http://localhost:3001', 'Servidor API')
    .addTag('Eventos', 'Registro y gestión de eventos operacionales')
    .addTag('Incidentes', 'Creación y administración de incidentes')
    .addTag('Alertas', 'Procesamiento asíncrono de alertas')
    .addTag('Analytics', 'Métricas y tendencias del dashboard')
    .addTag('Notificaciones', 'Gestión de notificaciones')
    .addTag('Health', 'Endpoints de salud de la aplicación')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document, {
    swaggerOptions: {
      persistAuthorization: true,
      filter: true,
      showRequestHeaders: true,
      defaultModelsExpandDepth: 1,
    },
    customCss: `
      .topbar { background-color: #2c3e50; }
      .info { margin: 20px 0; }
      .scheme-container { background-color: #f8f9fa; }
    `,
  });

  // ============================================================
  // LOGGER Y STARTUP
  // ============================================================

  const port = process.env.PORT || 3001;
  const env = process.env.NODE_ENV || 'development';

  await app.listen(port, '0.0.0.0');

  logger.log(
    `
╔════════════════════════════════════════════════════════════════╗
║         PLATAFORMA DE INCIDENTES Y MONITOREO                  ║
║                        EN LÍNEA                                ║
╠════════════════════════════════════════════════════════════════╣
║ Entorno:            ${env.padEnd(49)}║
║ Puerto:             ${port.toString().padEnd(49)}║
║ API:                http://localhost:${port.toString().padEnd(35)}║
║ Swagger/Docs:       http://localhost:${port}/api/docs${' '.repeat(27)}║
║ WebSocket:          ws://localhost:${port.toString().padEnd(38)}║
╚════════════════════════════════════════════════════════════════╝
    `.trim(),
  );
}

bootstrap().catch((error) => {
  console.error('Error iniciando aplicación:', error);
  process.exit(1);
});
