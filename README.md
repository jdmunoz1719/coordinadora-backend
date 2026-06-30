# Backend — API de Gestión de Incidentes

## Arquitectura

Arquitectura hexagonal (Ports & Adapters) con DDD, organizada por features. Cada feature es completamente autónoma: ninguna importa directamente de otra.

```
src/
├── core/                     # Infraestructura transversal
│   ├── application/dtos/     # PaginationQueryDto, PaginationResponseDto
│   ├── infrastructure/
│   │   ├── database/postgres/ # PrismaModule + PrismaService
│   │   └── database/redis/    # RedisModule + RedisService
│   └── presentation/         # Decoradores compartidos (Swagger)
│
├── shared/                   # Código de dominio compartido
│   ├── domain/               # DomainEvent base class
│   ├── exceptions/           # DomainException, ApplicationException, InfrastructureException
│   ├── value-objects/        # Id<TBrand> genérico
│   ├── websockets/           # Dashboard Socket.IO gateway
│   └── services/             # DashboardNotifierService, LoggerService
│
├── features/
│   ├── events/               # Registro y consulta de eventos
│   ├── incidents/            # Ciclo de vida de incidentes
│   ├── alerts/               # Procesamiento async de alertas (BullMQ)
│   ├── metrics/              # Métricas para el dashboard
│   ├── applications/         # Dato maestro
│   ├── event-types/          # Dato maestro
│   ├── severity-levels/      # Dato maestro
│   ├── incident-statuses/    # Dato maestro
│   ├── alert-statuses/       # Dato maestro
│   └── users/                # Dato maestro
│
└── common/
    ├── filters/              # GlobalExceptionFilter
    └── helpers/              # Paginación
```

### Capas internas de cada feature

```
feature/
├── domain/
│   ├── entities/             # Entidades con invariantes (create() estático)
│   ├── value-objects/        # VOs inmutables con validación en constructor
│   └── events/               # Domain events (extends DomainEvent)
├── application/
│   ├── use-cases/            # Un caso de uso por carpeta
│   └── ports/                # Puertos como abstract class (tokens de DI)
│       └── dtos/             # DTOs de lectura (read model)
├── infrastructure/
│   ├── repositories/         # Implementaciones Prisma
│   ├── cache/                # Adaptadores Redis
│   ├── messaging/            # Adaptadores BullMQ (publisher, notifier)
│   ├── processors/           # Procesadores BullMQ (@Processor)
│   └── providers/            # Adaptadores para validación cruzada
└── presentation/
    ├── *.controller.ts
    └── dtos/                 # DTOs de entrada con class-validator
```

### Reglas de arquitectura

- Los puertos son `abstract class` (nunca interfaces ni string tokens) — NestJS los usa como tokens de DI directamente.
- El dominio no tiene dependencias de framework. Sin `@Injectable` en entidades ni VOs.
- Cross-feature: si una feature necesita validar existencia de dato de otra (ej. `applicationId`), declara su propio puerto (`IApplicationProviderPort`) e implementa el adaptador en su propia `infrastructure/providers/`. Nunca importa el módulo ajeno.
- Los domain events se emiten desde la entidad (`pullDomainEvents()`), el use case los despacha.

### Flujo async (BullMQ)

```
CreateEventUseCase
  → EventEntity.create()          # emite EventRegisteredDomainEvent si alertable
  → eventRepository.create()
  → eventPublisher.publish()      # encola job en queue 'alerts' (solo si alertable)
  → eventPublisher.publishStatsRefresh()  # encola job en queue 'events' (siempre, delay 3s, deduplicado)

AlertProcessor  ← queue 'alerts'
  → CreateAlertUseCase
  → DashboardNotifierService (WebSocket)

EventStatsProcessor  ← queue 'events'
  → actualiza caché de estadísticas
  → DashboardNotifierService (WebSocket)
```

### Stack

| Componente | Tecnología |
|---|---|
| Framework | NestJS 11 + Fastify |
| Base de datos | PostgreSQL + Prisma ORM |
| Cache / Cola | Redis + BullMQ |
| WebSocket | Socket.IO (`@nestjs/platform-socket.io`) |
| Logging | Pino + pino-pretty |
| Validación | class-validator + class-transformer |
| Documentación | Swagger (`/api/docs`) |

---

## Variables de entorno

Copia `.env.example` a `.env`:

```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/coordinadora?schema=public"

REDIS_HOST=localhost
REDIS_PORT=6379
REDIS_PASSWORD=""
REDIS_DB=0
REDIS_URL="redis://localhost:6379/0"

PORT=3001
NODE_ENV=development
LOG_LEVEL=info
```

---

## Cómo ejecutar

### Requisitos previos

- Node.js >= 20
- PostgreSQL corriendo
- Redis corriendo

### Instalación y arranque

```bash
# Instalar dependencias
npm install

# Generar cliente Prisma
npm run db:generate

# Aplicar migraciones
npm run db:migrate

# Poblar datos maestros
npm run db:seed

# Servidor de desarrollo con hot reload
npm run dev
```

El servidor queda disponible en `http://localhost:3001`.  
Swagger en `http://localhost:3001/api/docs`.

### Otros comandos

```bash
npm run build             # Compilar a dist/
npm start                 # Ejecutar build de producción
npm run lint              # ESLint
npm run lint:fix          # ESLint con autofix
npm run test              # Jest
npm run test:watch        # Jest en modo watch
npm run test:cov          # Cobertura
npm run db:studio         # Prisma Studio (inspector visual de BD)
npm run db:reset          # Resetear BD y re-aplicar migraciones
```
