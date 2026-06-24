/**
 * seed.ts
 *
 * Script para llenar tablas maestras con datos iniciales.
 * Contiene severidades, tipos de eventos, estados, prioridades, etc.
 *
 * Ejecutar: npx ts-node prisma/seed.ts
 */

import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Iniciando seeding de datos maestros...\n');

  // ============================================================
  // SEVERITY LEVELS
  // ============================================================
  console.log('Insertando Severity Levels...');
  await prisma.severityLevel.deleteMany({});

  const severities = await Promise.all([
    prisma.severityLevel.create({
      data: {
        code: 'INFO',
        name: 'Información',
        color: '#0000FF',
        isAlertable: false,
      },
    }),

    prisma.severityLevel.create({
      data: {
        code: 'LOW',
        name: 'Bajo',
        color: '#00AA00',
        isAlertable: false,
      },
    }),
    prisma.severityLevel.create({
      data: {
        code: 'MEDIUM',
        name: 'Medio',
        color: '#FFAA00',
        isAlertable: false,
      },
    }),
    prisma.severityLevel.create({
      data: {
        code: 'HIGH',
        name: 'Alto',
        color: '#FF6B00',
        isAlertable: false,
      },
    }),
    prisma.severityLevel.create({
      data: {
        code: 'CRITICAL',
        name: 'Crítico',
        color: '#FF0000',
        isAlertable: true,
      },
    }),
  ]);

  console.log(`${severities.length} Severity Levels creados\n`);

  // ============================================================
  // EVENT TYPES
  // ============================================================
  console.log('Insertando Event Types...');
  await prisma.eventType.deleteMany({});

  const eventTypes = await Promise.all([
    prisma.eventType.create({
      data: {
        code: 'ERROR',
        name: 'Error',
        description: 'Error en aplicación',
      },
    }),
    prisma.eventType.create({
      data: {
        code: 'WARNING',
        name: 'Advertencia',
        description: 'Advertencia del sistema',
      },
    }),
    prisma.eventType.create({
      data: {
        code: 'INFO',
        name: 'Información',
        description: 'Evento informativo',
      },
    }),
    prisma.eventType.create({
      data: {
        code: 'SECURITY',
        name: 'Seguridad',
        description: 'Evento de seguridad',
      },
    }),
  ]);

  console.log(`${eventTypes.length} Event Types creados\n`);

  // ============================================================
  // INCIDENT STATUSES
  // ============================================================
  console.log('Insertando Incident Statuses...');
  await prisma.incidentStatus.deleteMany({});

  const statuses = await Promise.all([
    prisma.incidentStatus.create({
      data: {
        code: 'OPEN',
        name: 'Abierto',
        color: '#FF0000',
        sequence: 1,
        allowTransitionsTo: JSON.stringify(['IN_PROGRESS', 'ON_HOLD']),
      },
    }),
    prisma.incidentStatus.create({
      data: {
        code: 'IN_PROGRESS',
        name: 'En Progreso',
        color: '#FFAA00',
        sequence: 2,
        allowTransitionsTo: JSON.stringify(['ON_HOLD', 'RESOLVED', 'OPEN']),
      },
    }),
    prisma.incidentStatus.create({
      data: {
        code: 'ON_HOLD',
        name: 'En Espera',
        color: '#FFC700',
        sequence: 3,
        allowTransitionsTo: JSON.stringify(['IN_PROGRESS', 'OPEN']),
      },
    }),
    prisma.incidentStatus.create({
      data: {
        code: 'RESOLVED',
        name: 'Resuelto',
        color: '#00AA00',
        sequence: 4,
        allowTransitionsTo: JSON.stringify(['CLOSED']),
      },
    }),
    prisma.incidentStatus.create({
      data: {
        code: 'CLOSED',
        name: 'Cerrado',
        color: '#0000FF',
        sequence: 5,
        allowTransitionsTo: JSON.stringify([]),
      },
    }),
  ]);

  console.log(`${statuses.length} Incident Statuses creados\n`);

  // ============================================================
  // INCIDENT PRIORITIES
  // ============================================================
  console.log('Insertando Incident Priorities...');
  await prisma.incidentPriority.deleteMany({});

  const priorities = await Promise.all([
    prisma.incidentPriority.create({
      data: {
        code: 'P0',
        name: 'Crítica',
        level: 5,
      },
    }),
    prisma.incidentPriority.create({
      data: {
        code: 'P1',
        name: 'Alta',
        level: 4,
      },
    }),
    prisma.incidentPriority.create({
      data: {
        code: 'P2',
        name: 'Media',
        level: 3,
      },
    }),
    prisma.incidentPriority.create({
      data: {
        code: 'P3',
        name: 'Baja',
        level: 2,
      },
    }),
    prisma.incidentPriority.create({
      data: {
        code: 'P4',
        name: 'Muy Baja',
        level: 1,
      },
    }),
  ]);

  console.log(`${priorities.length} Incident Priorities creados\n`);

  // ============================================================
  // ALERT STATUSES
  // ============================================================
  console.log('Insertando Alert Statuses...');
  await prisma.alertStatus.deleteMany({});

  const alertStatuses = await Promise.all([
    prisma.alertStatus.create({
      data: {
        code: 'PENDING',
        name: 'Pendiente',
        description: 'Alerta pendiente de procesar',
      },
    }),
    prisma.alertStatus.create({
      data: {
        code: 'PROCESSED',
        name: 'Procesada',
        description: 'Alerta procesada',
      },
    }),
    prisma.alertStatus.create({
      data: {
        code: 'ACKNOWLEDGED',
        name: 'Reconocida',
        description: 'Alerta reconocida por usuario',
      },
    }),
    prisma.alertStatus.create({
      data: {
        code: 'RESOLVED',
        name: 'Resuelta',
        description: 'Alerta resuelta',
      },
    }),
  ]);

  console.log(`${alertStatuses.length} Alert Statuses creados\n`);

  // ============================================================
  // APPLICATIONS
  // ============================================================
  console.log('Insertando Applications...');
  await prisma.application.deleteMany({});

  const applications = await Promise.all([
    prisma.application.create({
      data: {
        code: 'APP_PAYMENT',
        name: 'Payment Service',
        description: 'Servicio de pagos',
      },
    }),
    prisma.application.create({
      data: {
        code: 'APP_INVENTORY',
        name: 'Inventory Service',
        description: 'Servicio de inventario',
      },
    }),
    prisma.application.create({
      data: {
        code: 'APP_AUTH',
        name: 'Auth Service',
        description: 'Servicio de autenticación',
      },
    }),
    prisma.application.create({
      data: {
        code: 'APP_NOTIFICATION',
        name: 'Notification Service',
        description: 'Servicio de notificaciones',
      },
    }),
    prisma.application.create({
      data: {
        code: 'APP_ORDERS',
        name: 'Orders Service',
        description: 'Servicio de órdenes',
      },
    }),
  ]);

  console.log(`${applications.length} Applications creadas\n`);

  // ============================================================
  // USERS
  // ============================================================
  console.log('Insertando Users...');
  await prisma.user.deleteMany({});

  const users = await Promise.all([
    prisma.user.create({
      data: {
        email: 'john.ops@example.com',
        name: 'John Operations',
        role: 'ENGINEER',
      },
    }),
    prisma.user.create({
      data: {
        email: 'jane.dev@example.com',
        name: 'Jane Development',
        role: 'ENGINEER',
      },
    }),
    prisma.user.create({
      data: {
        email: 'bob.dba@example.com',
        name: 'Bob Database',
        role: 'ENGINEER',
      },
    }),
    prisma.user.create({
      data: {
        email: 'alice.admin@example.com',
        name: 'Alice Admin',
        role: 'ADMIN',
      },
    }),
    prisma.user.create({
      data: {
        email: 'charlie.oncall@example.com',
        name: 'Charlie OnCall',
        role: 'ONCALL',
      },
    }),
  ]);

  console.log(`${users.length} Users creados\n`);

  console.log('═══════════════════════════════════════');
  console.log('Seeding completado exitosamente!');
  console.log('═══════════════════════════════════════\n');

  console.log('Resumen:');
  console.log(`  • Severity Levels: ${severities.length}`);
  console.log(`  • Event Types: ${eventTypes.length}`);
  console.log(`  • Incident Statuses: ${statuses.length}`);
  console.log(`  • Incident Priorities: ${priorities.length}`);
  console.log(`  • Alert Statuses: ${alertStatuses.length}`);
  console.log(`  • Applications: ${applications.length}`);
  console.log(`  • Users: ${users.length}\n`);
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(' Error en seeding:', e);
    await prisma.$disconnect();
    process.exit(1);
  });
