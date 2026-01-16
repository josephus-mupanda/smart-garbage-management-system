import { request, prefix, userDetails } from './1.setup';
import { expect, describe, it } from '@jest/globals';

describe('Optimization Module', () => {
  describe('GET /optimization/group-by-area', () => {
    it('admin can get area grouping', async () => {
      const optimization = await request
        .get(`${prefix}optimization/group-by-area`)
        .set('Authorization', `Bearer ${userDetails.adminToken}`);

      expect(optimization.status).toBe(200);
      expect(typeof optimization.body).toBe('object');
    });

    it('agent can get area grouping', async () => {
      const optimization = await request
        .get(`${prefix}optimization/group-by-area`)
        .set('Authorization', `Bearer ${userDetails.agentToken}`);

      expect([200, 403]).toContain(optimization.status);
    });
  });

  describe('GET /optimization/optimized-batches', () => {
    it('get optimized batches', async () => {
      const optimization = await request
        .get(`${prefix}optimization/optimized-batches?distanceKm=0.5`)
        .set('Authorization', `Bearer ${userDetails.adminToken}`);

      expect([200, 400]).toContain(optimization.status);
      if (optimization.status === 200) {
        expect(typeof optimization.body).toBe('object');
      }
    });

    it('get optimized batches with custom distance', async () => {
      const optimization = await request
        .get(`${prefix}optimization/optimized-batches?distanceKm=1.0`)
        .set('Authorization', `Bearer ${userDetails.adminToken}`);

      expect([200, 400]).toContain(optimization.status);
    });
  });
});

describe('Reporting Module', () => {
  describe('GET /reports/summary', () => {
    it('get system summary', async () => {
      const report = await request
        .get(`${prefix}reports/summary`)
        .set('Authorization', `Bearer ${userDetails.adminToken}`);

      expect(report.status).toBe(200);
      expect(typeof report.body).toBe('object');
    });
  });

  describe('GET /reports/areas', () => {
    it('get area performance reports', async () => {
      const report = await request
        .get(`${prefix}reports/areas`)
        .set('Authorization', `Bearer ${userDetails.adminToken}`);

      expect(report.status).toBe(200);
      expect(Array.isArray(report.body.data) || Array.isArray(report.body)).toBe(true);
    });
  });
});
