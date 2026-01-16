import supertest from 'supertest';
import app from '../src/app';
import { expect, describe, it, afterAll, beforeAll, beforeEach, afterEach } from '@jest/globals';
import { Sequelize } from 'sequelize';
import { env } from '../src/config/env';
import { setupTestUsers } from './0.setup-data';

let sequelize: Sequelize;
export const request = supertest(app);
export const prefix = `/api/v1/`;
export let userDetails = {
  adminToken: '',
  agentToken: '',
};

beforeAll(async () => {
  try {
    console.log('🔧 Setting up test environment...');

    // Connect to test database
    const config = env.db;
    sequelize = new Sequelize({
      username: config.user,
      password: config.password,
      database: config.name,
      host: config.host,
      port: config.port,
      dialect: 'postgres',
      logging: false,
    });

    await sequelize.authenticate();
    console.log('✅ Test database connected');

    // Setup test users and get their tokens
    const users = await setupTestUsers();
    userDetails = {
      adminToken: users.admin.token || '',
      agentToken: users.agent.token || '',
    };

    console.log('✅ Test users setup complete');
    console.log(`Admin token: ${userDetails.adminToken ? 'Present' : 'Missing'}`);
    console.log(`Agent token: ${userDetails.agentToken ? 'Present' : 'Missing'}`);
  } catch (error) {
    console.error('❌ Test setup failed:', error);
    throw error;
  }
});

beforeEach(() => {
  jest.clearAllMocks();
});

afterAll(async () => {
  if (sequelize) {
    await sequelize.close();
    console.log('✅ Test database connection closed');
  }
});

afterEach(() => {
  jest.clearAllMocks();
});

// Test server health
describe('Testing Server', () => {
  it('welcome Message', async () => {
    const res = await request.get('/');
    expect([200, 404]).toContain(res.status);
  });
});
