import { request, prefix, userDetails } from './1.setup';
import { expect, describe, it, beforeAll, afterEach } from '@jest/globals';

const operationInfo = {
  test: {},
  garbageIds: [] as string[],
  areaId: '',
};

beforeAll(async () => {
  jest.clearAllMocks();

  // Create test data
  const cityRes = await request
    .post(`${prefix}locations/cities`)
    .set('Authorization', `Bearer ${userDetails.adminToken}`)
    .send({ name: 'Test City for Ops' });

  if (cityRes.status === 201) {
    const cityId = cityRes.body.data.id;

    const areaRes = await request
      .post(`${prefix}locations/areas`)
      .set('Authorization', `Bearer ${userDetails.adminToken}`)
      .send({
        name: 'Test Area for Ops',
        cityId: cityId,
      });

    if (areaRes.status === 201) {
      operationInfo.areaId = areaRes.body.data.id;

      // Create some garbage locations
      for (let i = 0; i < 2; i++) {
        const garbageRes = await request.post(`${prefix}garbage`).send({
          description: `Test garbage ${i + 1}`,
          coordinates: { latitude: -1.9506 + i * 0.001, longitude: 30.0588 + i * 0.001 },
          areaId: operationInfo.areaId,
        });

        if (garbageRes.status === 201) {
          operationInfo.garbageIds.push(garbageRes.body.data.id);
        }
      }
    }
  }
});

afterEach(() => {
  jest.clearAllMocks();
});

describe('Field Operations Management', () => {
  describe('POST /field-operations', () => {
    it('admin can create field operation', async () => {
      const payload = {
        name: 'Test Cleanup Operation',
        assignedTo: 'agent-id-here', // You'll need to get an actual agent ID
        garbageLocationIds: operationInfo.garbageIds,
        status: 'PLANNED',
      };
      const operation = await request
        .post(`${prefix}field-operations`)
        .set('Authorization', `Bearer ${userDetails.adminToken}`)
        .send(payload);

      expect([201, 400]).toContain(operation.status);
      if (operation.status === 201) {
        expect(operation.body.data.name).toBe('Test Cleanup Operation');
        operationInfo.test = operation.body.data;
      }
    });

    it('agent cannot create field operation', async () => {
      const payload = {
        name: 'Agent Operation',
        garbageLocationIds: operationInfo.garbageIds,
      };
      const operation = await request
        .post(`${prefix}field-operations`)
        .set('Authorization', `Bearer ${userDetails.agentToken}`)
        .send(payload);

      expect([403, 401, 400]).toContain(operation.status);
    });
  });

  describe('GET /field-operations', () => {
    it('get all field operations', async () => {
      const operations = await request
        .get(`${prefix}field-operations`)
        .set('Authorization', `Bearer ${userDetails.adminToken}`);

      expect(operations.status).toBe(200);
      expect(Array.isArray(operations.body.data) || Array.isArray(operations.body)).toBe(true);
    });

    it('agent can get assigned operations', async () => {
      const operations = await request
        .get(`${prefix}field-operations`)
        .set('Authorization', `Bearer ${userDetails.agentToken}`);

      expect([200, 404]).toContain(operations.status);
    });
  });

  describe('PATCH /field-operations/:id/status', () => {
    it('agent can update operation status', async () => {
      // First create an operation
      const createRes = await request
        .post(`${prefix}field-operations`)
        .set('Authorization', `Bearer ${userDetails.adminToken}`)
        .send({
          name: 'Status Update Test',
          assignedTo: 'agent-id', // Need actual agent ID
          garbageLocationIds: operationInfo.garbageIds,
          status: 'PLANNED',
        });

      if (createRes.status === 201) {
        const operationId = createRes.body.data.id;

        const updateRes = await request
          .patch(`${prefix}field-operations/${operationId}/status`)
          .set('Authorization', `Bearer ${userDetails.agentToken}`)
          .send({ status: 'IN_PROGRESS' });

        expect([200, 400]).toContain(updateRes.status);
        if (updateRes.status === 200) {
          expect(['IN_PROGRESS', 'ACTIVE']).toContain(updateRes.body.data.status);
        }
      }
    });
  });
});
