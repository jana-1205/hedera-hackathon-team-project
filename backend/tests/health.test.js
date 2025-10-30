
import app from '../server.js';
import request from 'supertest';
describe('Health Check API', () => {
  it('should return health status without authentication', async () => {
    const response = await request(app)
      .get('/api/health')
      .expect(200);
    
    expect(response.body.status).toBe('OK');
    expect(response.body.message).toBeDefined();
    expect(response.body.timestamp).toBeDefined();
  });
});