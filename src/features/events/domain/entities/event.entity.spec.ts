import { DomainException } from 'src/shared/exceptions/domain.exception';
import { EventId } from '../value-objects/event-id.vo';
import { EventEntity } from './event.entity';

const baseProps = {
  applicationId: '550e8400-e29b-41d4-a716-446655440000',
  description: 'Test event description',
  eventTypeId: 1,
  severityId: 2,
  occurredAt: new Date('2026-06-26T00:00:00Z'),
  traceId: 'trace-abc',
};

describe('EventEntity', () => {
  describe('create()', () => {
    it('crea una entidad con ID y createdAt generados', () => {
      const entity = EventEntity.create(baseProps);
      expect(entity.getId()).toBeInstanceOf(EventId);
      expect(entity.getId().value).toBeTruthy();
      const primitives = entity.toPrimitives();
      expect(primitives.createdAt).toBeInstanceOf(Date);
    });

    it('almacena las props recibidas correctamente', () => {
      const entity = EventEntity.create(baseProps);
      const primitives = entity.toPrimitives();
      expect(primitives.applicationId).toBe(baseProps.applicationId);
      expect(primitives.description).toBe(baseProps.description);
      expect(primitives.eventTypeId).toBe(baseProps.eventTypeId);
      expect(primitives.severityId).toBe(baseProps.severityId);
      expect(primitives.traceId).toBe(baseProps.traceId);
    });

    it('dos entidades creadas tienen IDs distintos', () => {
      const a = EventEntity.create(baseProps);
      const b = EventEntity.create(baseProps);
      expect(a.getId().value).not.toBe(b.getId().value);
    });

    // ─── Invariantes ─────────────────────────────────────────────────────────

    it('lanza DomainException si applicationId no es UUID', () => {
      expect(() =>
        EventEntity.create({ ...baseProps, applicationId: 'no-es-uuid' }),
      ).toThrow(DomainException);
    });

    it('lanza DomainException con código APPLICATION_ID_INVALID_FORMAT', () => {
      expect(() =>
        EventEntity.create({ ...baseProps, applicationId: 'invalid' }),
      ).toMatchObject({ code: 'APPLICATION_ID_INVALID_FORMAT' });
    });

    it('lanza DomainException si severityId es 0', () => {
      expect(() =>
        EventEntity.create({ ...baseProps, severityId: 0 }),
      ).toThrow(DomainException);
    });

    it('lanza DomainException si severityId es negativo', () => {
      expect(() =>
        EventEntity.create({ ...baseProps, severityId: -1 }),
      ).toMatchObject({ code: 'SEVERITY_ID_INVALID' });
    });

    it('lanza DomainException si eventTypeId es 0', () => {
      expect(() =>
        EventEntity.create({ ...baseProps, eventTypeId: 0 }),
      ).toMatchObject({ code: 'EVENT_TYPE_ID_INVALID' });
    });

    it('lanza DomainException si description está vacía', () => {
      expect(() =>
        EventEntity.create({ ...baseProps, description: '' }),
      ).toMatchObject({ code: 'DESCRIPTION_EMPTY' });
    });

    it('lanza DomainException si traceId está vacío', () => {
      expect(() =>
        EventEntity.create({ ...baseProps, traceId: '' }),
      ).toMatchObject({ code: 'ID_EMPTY' });
    });

    it('lanza DomainException si description supera 2000 caracteres', () => {
      expect(() =>
        EventEntity.create({ ...baseProps, description: 'a'.repeat(2001) }),
      ).toMatchObject({ code: 'DESCRIPTION_TOO_LONG' });
    });
  });

  describe('getters', () => {
    let entity: EventEntity;

    beforeEach(() => {
      entity = EventEntity.create(baseProps);
    });

    it('getApplicationId() retorna el applicationId', () => {
      expect(entity.getApplicationId()).toBe(baseProps.applicationId);
    });

    it('getTraceId() retorna el traceId como string', () => {
      expect(entity.getTraceId()).toBe(baseProps.traceId);
    });

    it('getDescription() retorna la descripción como string', () => {
      expect(entity.getDescription()).toBe(baseProps.description);
    });

    it('getOccurredAt() retorna la fecha de ocurrencia', () => {
      expect(entity.getOccurredAt()).toEqual(baseProps.occurredAt);
    });
  });

  describe('toPrimitives()', () => {
    it('retorna todos los valores como primitivos', () => {
      const entity = EventEntity.create(baseProps);
      const primitives = entity.toPrimitives();
      expect(typeof primitives.id).toBe('string');
      expect(typeof primitives.traceId).toBe('string');
      expect(typeof primitives.description).toBe('string');
      expect(primitives).not.toBe((entity as any).props);
    });
  });
});
