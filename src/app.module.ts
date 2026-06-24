/**
 * app.module.ts
 *
 * Módulo raíz de la aplicación.
 * Importa y configura:
 * - Módulos de infraestructura (BD, caché, colas, logging)
 * - Módulos de Bounded Contexts (Events, Incidents, Alerts, Notifications)
 * - Módulos de configuración global
 */

import { BullModule } from '@nestjs/bull';
import { CacheModule } from '@nestjs/cache-manager';
import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';

// Importar configuraciones
import { appConfig } from './config/app.config';
import { databaseConfig } from './config/database.config';
import { redisConfig } from './config/redis.config';

// Importar servicios compartidos
import { GlobalExceptionFilter } from './common/filters/global-exception.filter';
import { LoggerService } from './shared/services/logger.service';

// Importar módulos de infraestructura
import { PrismaModule } from './infrastructure/database/postgres/prisma.module';
import { RedisModule } from './infrastructure/database/redis/redis.module';

// Reference Data Features (Master Data)
import { AlertStatusesModule } from './features/alert-statuses/alert-statuses.module';
import { ApplicationsModule } from './features/applications/applications.module';
import { EventTypesModule } from './features/event-types/event-types.module';
import { IncidentStatusesModule } from './features/incident-statuses/incident-statuses.module';
import { SeverityLevelsModule } from './features/severity-levels/severity-levels.module';
import { UsersModule } from './features/users/users.module';

// Importar módulos de características (Features)
import { APP_FILTER } from '@nestjs/core';
import { AlertsModule } from './features/alerts/alerts.module';
import { AnalyticsModule } from './features/analytics/analytics.module';
import { EventsModule } from './features/events/events.module';
import { HealthModule } from './features/health/health.module';
import { IncidentEventsModule } from './features/incident-events/incident-events.module';
import { IncidentsModule } from './features/incidents/incidents.module';
import { SharedModule } from './shared/shared.module';

/**
 * APP MODULE - Módulo raíz de la aplicación.
 *
 * Jerarquía:
 * AppModule (raíz)
 * ├── ConfigModule (env vars)
 * ├── LoggerModule (logging)
 * ├── PrismaModule (PostgreSQL)
 * ├── CacheModule (Redis)
 * ├── BullModule (colas)
 * ├── EventsModule (BC Events)
 * ├── IncidentsModule (BC Incidents)
 * ├── AlertsModule (BC Alerts)
 * ├── NotificationsModule (BC Notifications)
 * └── HealthModule (health checks)
 */
@Module({
  imports: [
    /**
     * ConfigModule: Carga variables de entorno.
     *
     * Proporciona acceso a env vars en toda la app:
     * constructor(private configService: ConfigService) {}
     * const dbUrl = this.configService.get('DATABASE_URL');
     */
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
      load: [appConfig, databaseConfig, redisConfig],
      validationSchema: getValidationSchema(),
    }),

    /**
     * CacheModule: Caché con Redis.
     *
     * Permite usar decorators como:
     * @Cacheable()
     * @CacheEvict()
     */
    CacheModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: async (configService: ConfigService) => ({
        isGlobal: true,
        ttl: 60 * 5, // 5 minutos por defecto
        store: 'redis',
        url: configService.get('REDIS_URL'),
      }),
    }),

    /**
     * BullModule: Colas de trabajo con Redis.
     *
     * Permite procesar jobs asincronamente:
     * - Alert processing
     * - Notification sending
     * - Report generation
     */
    BullModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        redis: {
          host: configService.get('REDIS_HOST'),
          port: configService.get('REDIS_PORT'),
          password: configService.get('REDIS_PASSWORD'),
          db: configService.get('REDIS_DB'),
        },
        prefix: 'incidents-platform', // Prefijo para keys
        defaultJobOptions: {
          removeOnComplete: true, // Eliminar jobs completados
          removeOnFail: false, // Mantener jobs fallidos
          attempts: 3, // Reintentar 3 veces
          backoff: {
            type: 'exponential',
            delay: 2000,
          },
        },
      }),
    }),

    /**
     * PrismaModule: PostgreSQL database infrastructure
     */
    PrismaModule,

    /**
     * RedisModule: Redis cache infrastructure
     */
    RedisModule,

    /**
     * REFERENCE DATA FEATURES (Master Data con Hexagonal Architecture)
     *
     * Cada maestro es un feature independiente con su propia estructura:
     * - Domain: entities + value objects
     * - Application: ports (repositories)
     * - Infrastructure: persistence adapters
     *
     * Todos son @Global para ser inyectados en cualquier feature.
     */
    ApplicationsModule,
    EventTypesModule,
    SeverityLevelsModule,
    UsersModule,
    IncidentStatusesModule,
    AlertStatusesModule,

    /**
     * FEATURES (Hexagonal Architecture + DDD)
     *
     * Cada feature es independiente con estructura hexagonal:
     * - Domain: Lógica de negocio pura
     * - Application: Use cases y servicios de aplicación
     * - Infrastructure: Adaptadores, persistencia, módulo
     * - Presentation: Controladores REST
     */

    /**
     * Health Feature: Endpoints de salud de la aplicación.
     * GET /health - Health check
     * GET /health/ready - Readiness check
     * GET /health/live - Liveness check
     */
    HealthModule,

    /**
     * Events Feature: Registro de eventos operacionales.
     */
    EventsModule,

    /**
     * Incidents Feature: Gestión del ciclo de vida de incidentes.
     */
    IncidentsModule,

    /**
     * IncidentEvents Feature: Relaciones entre incidentes y eventos.
     */
    IncidentEventsModule,

    /**
     * Alerts Feature: Procesamiento asincrónico de alertas.
     */
    AlertsModule,
    AnalyticsModule,
    SharedModule,
  ],

  providers: [
    /**
     * LoggerService: Logger estructurado (Pino).
     *
     * Uso:
     * constructor(private logger: LoggerService) {}
     * this.logger.log('Mensaje', 'ContextName');
     * this.logger.error('Error', 'ContextName');
     * this.logger.warn('Warning', 'ContextName');
     * this.logger.debug('Debug info', 'ContextName');
     */
    LoggerService,
    /**
     * GlobalExceptionFilter: Manejo global de excepciones.
     *
     * Captura todas las excepciones no manejadas y las transforma en respuestas HTTP.
     * También loguea los errores usando LoggerService.
     */
    { provide: APP_FILTER, useClass: GlobalExceptionFilter },
  ],

  /**
   * Exportar servicios globales para que otros módulos los usen.
   */
  exports: [LoggerService],
})
export class AppModule {
  /**
   * Constructor ejecutado cuando módulo se inicializa.
   */
  constructor(private logger: LoggerService) {
    this.logStartup();
  }

  /**
   * Log información de startup.
   */
  private logStartup(): void {
    this.logger.log(
      `AppModule initialized with hexagonal architecture + DDD`,
      'AppModule',
    );
  }
}

/**
 * Schema de validación de variables de entorno.
 *
 * Usa Joi para validar que todas las variables requeridas
 * estén presentes y con el formato correcto.
 */
function getValidationSchema() {
  const Joi = require('joi');

  return Joi.object({
    NODE_ENV: Joi.string()
      .valid('development', 'production', 'staging')
      .default('development'),
    PORT: Joi.number().default(3001),
    LOG_LEVEL: Joi.string()
      .valid('fatal', 'error', 'warn', 'info', 'debug', 'trace')
      .default('info'),

    // Database
    DATABASE_URL: Joi.string().required(),

    // Redis
    REDIS_HOST: Joi.string().default('localhost'),
    REDIS_PORT: Joi.number().default(6379),
    REDIS_PASSWORD: Joi.string().optional(),
    REDIS_DB: Joi.number().default(0),
    REDIS_URL: Joi.string().optional(),

    // CORS
    CORS_ORIGIN: Joi.string().default('http://localhost:5173'),

    // API
    API_URL: Joi.string().default('http://localhost:3001'),
  }).unknown(true);
}
