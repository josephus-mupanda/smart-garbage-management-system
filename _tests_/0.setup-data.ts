import { request, prefix } from './1.setup';

export interface TestUser {
  email: string;
  password: string;
  role: 'ADMIN' | 'AGENT';
  token?: string;
}

export const testUsers = {
  admin: {
    email: 'admin@test.com',
    password: 'Admin123!',
    role: 'ADMIN' as const,
  },
  agent: {
    email: 'agent@test.com',
    password: 'Agent123!',
    role: 'AGENT' as const,
  },
};

export async function setupTestUsers() {
  const usersWithTokens: { [key: string]: TestUser } = { ...testUsers };

  console.log('🔐 Setting up test users...');

  // Try to login with seeded admin (from seeders)
  const seededAdminLogin = await request.post(`${prefix}auth/login`).send({
    email: 'admin@admin.com',
    password: 'password',
  });

  if (seededAdminLogin.status === 200) {
    console.log('✅ Logged in with seeded admin');
    usersWithTokens.admin.token = seededAdminLogin.body.token || seededAdminLogin.body.data?.token;
  } else {
    console.log('❌ No seeded admin found, trying to create one...');

    // Try to create admin directly
    try {
      const adminRegister = await request.post(`${prefix}auth/register`).send({
        email: testUsers.admin.email,
        password: testUsers.admin.password,
        role: 'ADMIN',
      });

      if ([201, 200].includes(adminRegister.status)) {
        console.log('✅ Admin registered');

        // Login with new admin
        const adminLogin = await request.post(`${prefix}auth/login`).send({
          email: testUsers.admin.email,
          password: testUsers.admin.password,
        });

        if (adminLogin.status === 200) {
          usersWithTokens.admin.token = adminLogin.body.token || adminLogin.body.data?.token;
        }
      }
    } catch (error) {
      console.log('⚠️ Admin registration failed, will try existing users');
    }
  }

  // Create agent if we have admin token
  if (usersWithTokens.admin.token) {
    try {
      const agentRes = await request
        .post(`${prefix}auth/register`)
        .set('Authorization', `Bearer ${usersWithTokens.admin.token}`)
        .send(testUsers.agent);

      if ([201, 200, 409].includes(agentRes.status)) {
        console.log('✅ Agent user created/exists');

        // Login agent
        const agentLogin = await request.post(`${prefix}auth/login`).send({
          email: testUsers.agent.email,
          password: testUsers.agent.password,
        });

        if (agentLogin.status === 200) {
          usersWithTokens.agent.token = agentLogin.body.token || agentLogin.body.data?.token;
          console.log('✅ Agent logged in');
        }
      }
    } catch (error) {
      console.log('⚠️ Agent creation failed:');
    }
  } else {
    console.log('⚠️ No admin token, cannot create agent');
  }

  console.log('📊 Setup results:');
  console.log(`   Admin token: ${usersWithTokens.admin.token ? '✅ Present' : '❌ Missing'}`);
  console.log(`   Agent token: ${usersWithTokens.agent.token ? '✅ Present' : '❌ Missing'}`);

  return usersWithTokens;
}
