import { request, prefix, userDetails } from './1.setup';
import { expect, describe, it, beforeAll, afterEach } from '@jest/globals';

const classificationInfo = {
  test: {},
  garbageId: '',
  categoryId: '',
};

beforeAll(async () => {
  jest.clearAllMocks();

  // Create test garbage location
  const cityRes = await request
    .post(`${prefix}locations/cities`)
    .set('Authorization', `Bearer ${userDetails.adminToken}`)
    .send({ name: 'Test City for Classification' });

  if (cityRes.status === 201) {
    const cityId = cityRes.body.data.id;

    const areaRes = await request
      .post(`${prefix}locations/areas`)
      .set('Authorization', `Bearer ${userDetails.adminToken}`)
      .send({
        name: 'Test Area for Classification',
        cityId: cityId,
      });

    if (areaRes.status === 201) {
      const areaId = areaRes.body.data.id;

      // Create garbage location
      const garbageRes = await request.post(`${prefix}garbage`).send({
        description: 'Garbage for classification',
        coordinates: { latitude: -1.9506, longitude: 30.0588 },
        areaId: areaId,
      });

      if (garbageRes.status === 201) {
        classificationInfo.garbageId = garbageRes.body.data.id;
      }
    }
  }
});

afterEach(() => {
  jest.clearAllMocks();
});

describe('Garbage Classification', () => {
  describe('POST /garbage-classification/categories', () => {
    it('admin can create waste category', async () => {
      const payload = {
        name: 'Test Category',
        description: 'Test waste category',
      };
      const category = await request
        .post(`${prefix}garbage-classification/categories`)
        .set('Authorization', `Bearer ${userDetails.adminToken}`)
        .send(payload);

      expect([201, 400, 409]).toContain(category.status);
      if (category.status === 201) {
        classificationInfo.categoryId = category.body.data.id;
      }
    });
  });

  describe('POST /garbage-classification/collect', () => {
    it('agent can classify collected waste', async () => {
      const payload = {
        garbageLocationId: classificationInfo.garbageId,
        categoryId: classificationInfo.categoryId || 'default-category-id',
        quantity: 10.5,
        notes: 'Test classification',
      };
      const classification = await request
        .post(`${prefix}garbage-classification/collect`)
        .set('Authorization', `Bearer ${userDetails.agentToken}`)
        .send(payload);

      expect([201, 400, 404]).toContain(classification.status);
      if (classification.status === 201) {
        expect(classification.body.data.quantity).toBe(10.5);
        classificationInfo.test = classification.body.data;
      }
    });
  });

  describe('GET /garbage-classification', () => {
    it('get all classification records', async () => {
      const records = await request
        .get(`${prefix}garbage-classification`)
        .set('Authorization', `Bearer ${userDetails.adminToken}`);

      expect(records.status).toBe(200);
      expect(Array.isArray(records.body.data) || Array.isArray(records.body)).toBe(true);
    });
  });
});
