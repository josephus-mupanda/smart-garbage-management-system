import { userDetails } from './1.setup';

export function skipIfNoToken(tokenType: 'admin' | 'agent') {
  if (!userDetails[`${tokenType}Token`]) {
    console.warn(`⚠️ Skipping test - no ${tokenType} token available`);
    return true;
  }
  return false;
}

export function getAuthHeader(tokenType: 'admin' | 'agent') {
  const token = userDetails[`${tokenType}Token`];
  return token ? { Authorization: `Bearer ${token}` } : {};
}

export function shouldRunTest() {
  // Check if we have at least admin token
  if (!userDetails.adminToken) {
    console.warn('⚠️ Skipping tests - no admin token');
    return false;
  }
  return true;
}
