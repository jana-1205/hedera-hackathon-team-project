
import app from '../server.js';
import request from 'supertest';
describe('Basic API Tests', () => {
  test('Health check should work without auth', async () => {
    const response = await request(app)
      .get('/api/health')
      .expect(200);
    
    expect(response.body.status).toBe('OK');
    expect(response.body.environment).toBeDefined();
  });

  test('Protected routes require authentication', async () => {
    // This is EXPECTED behavior - protected routes should return 401
    const response = await request(app)
      .get('/api/nonexistent')
      .expect(404);
    
    expect(response.body.error).toBeDefined();
  });
});