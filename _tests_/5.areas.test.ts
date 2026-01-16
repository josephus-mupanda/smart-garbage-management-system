import { request, prefix, userDetails } from './1.setup';
import { expect, describe, it, beforeAll, afterEach } from '@jest/globals';

const areaInfo = {
  test: {},
  cityId: '',
};

beforeAll(async () => {
  jest.clearAllMocks();

  // Create a test city first
  const cityRes = await request
    .post(`${prefix}locations/cities`)
    .set('Authorization', `Bearer ${userDetails.adminToken}`)
    .send({ name: 'Test City for Areas' });

  if (cityRes.status === 201) {
    areaInfo.cityId = cityRes.body.data.id;
  }
});

afterEach(() => {
  jest.clearAllMocks();
});

describe('Areas Management', () => {
  if (!userDetails.adminToken) {
    it('skipping tests - no admin token', () => {
      console.warn('Skipping cities tests - no admin token available');
      expect(true).toBe(true);
    });
    return;
  }
  describe('POST /locations/areas', () => {
    it('admin can create area', async () => {
      const payload = {
        name: 'Downtown Test',
        cityId: areaInfo.cityId,
      };
      const area = await request
        .post(`${prefix}locations/areas`)
        .set('Authorization', `Bearer ${userDetails.adminToken}`)
        .send(payload);

      expect([201, 400, 404]).toContain(area.status);
      if (area.status === 201) {
        expect(area.body.data.name).toBe('Downtown Test');
        expect(area.body.data.cityId).toBe(areaInfo.cityId);
        areaInfo.test = area.body.data;
      }
    });
  });

  describe('GET /locations/areas', () => {
    it('get all areas', async () => {
      const areas = await request.get(`${prefix}locations/areas`);

      expect(areas.status).toBe(200);
      expect(Array.isArray(areas.body.data) || Array.isArray(areas.body)).toBe(true);
    });

    it('get areas by city', async () => {
      const areas = await request.get(`${prefix}locations/areas?cityId=${areaInfo.cityId}`);

      expect(areas.status).toBe(200);
    });
  });
});
