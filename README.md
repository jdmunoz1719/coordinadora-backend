# Backend - Plataforma de Gestión de Incidentes

API REST para gestionar incidentes, eventos y alertas en tiempo real usando NestJS, PostgreSQL y WebSockets.

## Arquitectura

### Patrón Hexagonal (Ports & Adapters)

Cada **feature** es una carpeta autocontendida con estructura modular:

```
src/features/{feature}/
├── domain/                 # Lógica pura, agnóstica de framework
│   ├── entities/          # Clases de dominio (congeladas con Object.freeze)
│   ├── value-objects/     # Objetos de valor (IDs, tipos)
│   └── interfaces/        # Contratos de dominio
├── application/           # Casos de uso y orquestación
│   ├── ports/            # Interfaces (DI abstract class tokens)
│   ├── use-cases/        # Lógica de aplicación
│   ├── services/         # Servicios de aplicación
│   ├── dtos/             # Data Transfer Objects (entrada/salida)
│   └── mappers/          # Conversión entity → DTO
├── infrastructure/        # Implementaciones específicas
│   └── persistence/      # Adaptadores de base de datos (Prisma)
└── presentation/         # Controllers HTTP
    └── *.controller.ts
```

### Inyección de Dependencias

- **Tokens DI:** Abstract classes (nunca strings)
- **Modelos:** NestJS modules con `provide: IPort, useClass: Adapter`
- **Ventaja:** Type-safe, refactoreable, testeable

## Entidades & Props

Patrón consistente en todas las entities:

```typescript
interface EntityProps {
  id: EntityId;
  field: Type;
  relation?: RelatedEntity;
}

class Entity {
  private readonly props: EntityProps;
  
  constructor(props: EntityProps) {
    this.props = Object.freeze({ ...props });
  }
  
  static create(props: Omit<EntityProps, 'id' | 'createdAt'>): Entity {
    return new Entity({
      ...props,
      id: new EntityId(crypto.randomUUID()),
      createdAt: new Date(),
    });
  }
  
  toPrimitives(): EntityProps { return { ...this.props }; }
}
```

## Features

### 📋 Incidents
- CRUD de incidentes con estado (OPEN → IN_PROGRESS → RESOLVED)
- Asignación de usuarios
- Historial de cambios de estado con auditoría
- Paginación con filtros

**Rutas:**
- `POST /incidents` - Crear
- `GET /incidents` - Listar con paginación
- `PATCH /incidents/:id/update-status` - Cambiar estado

### 📊 Events
- Registro de eventos operacionales
- Filtros por aplicación, severidad, tipo, rango de fechas
- Paginación

**Rutas:**
- `GET /events` - Listar con filtros
- `POST /events` - Crear

### ⚠️ Alerts
- Generación automática por sistema
- Filtros por severidad, aplicación, estado, tipo
- Paginación

**Rutas:**
- `GET /alerts` - Listar con filtros

### 📈 Analytics
- Métricas de dashboard (incidentes abiertos/resueltos, alertas)
- Eventos por aplicación y severidad
- Tendencia de incidentes

**Rutas:**
- `GET /analytics/metrics` - Métricas generales
- `GET /analytics/events-by-application` - Desglose por app
- `GET /analytics/events-by-severity` - Desglose por severidad
- `GET /analytics/incidents-trend` - Tendencia de incidentes

### 🏥 Health
- Health check, readiness, liveness probes

## Flujo de Datos

```
HTTP Request
    ↓
Controller (Presentation)
    ↓
ApplicationService
    ↓
UseCase
    ↓
Repository Port (IRepository)
    ↓
Repository Adapter (Prisma)
    ↓
Database
    ↓
Mapper (Entity → DTO)
    ↓
HTTP Response
```

### WebSocket Events

Canal: `/dashboard`

**Eventos (solo cliente suscrito):**
- `incident:created` - Nuevo incidente
- `incident:status_updated` - Estado de incidente cambiado
- `alert:created` - Nueva alerta
- `event:critical` - Evento crítico

Exclusión de socket: Header `x-socket-id` usado para no notificar al cliente que causó el evento.

## Validación & DTOs

### Entrada (Presentation)
- `src/features/*/presentation/dtos/` → Input DTOs con `@IsString()`, `@IsInt()`, etc.
- ValidationPipe valida y transforma automáticamente

### Salida (Application)
- `src/features/*/application/dtos/` → Response DTOs con ejemplos Swagger

## Paginación

Centralizada en `PaginationHelper`:

```typescript
const skip = PaginationHelper.calculateSkip(page, limit);
// Luego: findMany({ skip, take: limit })
```

Todos los repositories usan: `{ page: number, limit: number, filters?: T }`

## Base de Datos

**PostgreSQL + Prisma ORM**

Schema en `prisma/schema.prisma`:
- Tablas maestras: EventType, SeverityLevel, Application, IncidentStatus, etc.
- Tablas transaccionales: Incident, Event, Alert, IncidentStatusHistory
- Índices en foreign keys y campos de búsqueda frecuente

Migraciones:
```bash
npx prisma migrate dev --name description
npx prisma db push          # Para dev rápido
```

## Configuración

**Variables de entorno (.env):**
```
DATABASE_URL=postgresql://user:pass@localhost:5432/coordinadora
REDIS_URL=redis://localhost:6379
NODE_ENV=development
PORT=3001
```

## Scripts

```bash
npm install                 # Instalar dependencias
npm run start              # Producción
npm run start:dev          # Watch mode con hot reload
npm run build              # Compilar TypeScript
npm run test               # Tests unitarios
npx prisma studio         # UI para DB
```

## Convenciones

✅ **Hacer:**
- Use abstract class tokens para DI
- Congelar props con Object.freeze()
- Mapear entities → DTOs en mappers
- Usar PaginationHelper para skip calculation
- Nombres descriptivos (IsUserFound no Found)

❌ **NO hacer:**
- String tokens en DI (@Inject('UserRepo'))
- Lógica de negocio en controllers
- Queries complejas sin pagination
- Entidades mutables

## Swagger

Auto-generado en `http://localhost:3001/api`

Ejemplos en DTOs vía `@ApiProperty({ example: '...' })`
