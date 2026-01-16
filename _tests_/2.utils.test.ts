import { describe, expect, test } from '@jest/globals';
import { signJwt } from '../src/utils/jwt.utils';
import { haversineDistance } from '../src/utils';

describe('Testing Utility Functions', () => {
  describe('JWT Utilities', () => {
    test('signJwt should generate a token', () => {
      const payload = { userId: '123', role: 'ADMIN' };
      const secret = 'test-secret';
      const token = signJwt(payload, secret, '1h');

      expect(token).toBeTruthy();
      expect(typeof token).toBe('string');
    });

    test('signJwt without expiresIn should generate token', () => {
      const payload = { userId: '456', role: 'AGENT' };
      const secret = 'test-secret';
      const token = signJwt(payload, secret);

      expect(token).toBeTruthy();
      expect(typeof token).toBe('string');
    });
  });

  describe('Geo Distance Utilities', () => {
    test('haversineDistance calculates correct distance', () => {
      // Kigali coordinates
      const lat1 = -1.9706;
      const lon1 = 30.1044;
      // Nearby point
      const lat2 = -1.9506;
      const lon2 = 30.0588;

      const distance = haversineDistance(lat1, lon1, lat2, lon2);

      expect(distance).toBeGreaterThan(0);
      expect(distance).toBeLessThan(10); // Should be less than 10km
      expect(typeof distance).toBe('number');
    });

    test('haversineDistance for same point is zero', () => {
      const lat = -1.9706;
      const lon = 30.1044;

      const distance = haversineDistance(lat, lon, lat, lon);

      expect(distance).toBe(0);
    });
  });
});
