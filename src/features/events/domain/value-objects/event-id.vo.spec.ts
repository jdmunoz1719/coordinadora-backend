import { EventId } from './event-id.vo';
import { DomainException } from 'src/shared/exceptions/domain.exception';

describe('EventId', () => {
  describe('generate()', () => {
    it('genera un UUID válido', () => {
      const id = EventId.generate();
      expect(id).toBeInstanceOf(EventId);
      expect(id.value).toMatch(
        /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i,
      );
    });

    it('genera IDs únicos en cada llamada', () => {
      const a = EventId.generate();
      const b = EventId.generate();
      expect(a.value).not.toBe(b.value);
    });
  });

  describe('constructor', () => {
    it('almacena el valor recibido', () => {
      const uuid = '123e4567-e89b-12d3-a456-426614174000';
      const id = new EventId(uuid);
      expect(id.value).toBe(uuid);
    });

    it('lanza DomainException si el valor está vacío', () => {
      expect(() => new EventId('')).toThrow(DomainException);
    });
  });

  describe('toString()', () => {
    it('retorna el valor como string', () => {
      const uuid = '123e4567-e89b-12d3-a456-426614174000';
      const id = new EventId(uuid);
      expect(id.toString()).toBe(uuid);
    });
  });

  describe('equals()', () => {
    it('retorna true para IDs con el mismo valor', () => {
      const uuid = '123e4567-e89b-12d3-a456-426614174000';
      expect(new EventId(uuid).equals(new EventId(uuid))).toBe(true);
    });

    it('retorna false para IDs distintos', () => {
      expect(
        new EventId('aaa').equals(new EventId('bbb')),
      ).toBe(false);
    });
  });
});
