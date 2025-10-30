
import app from '../server.js';
import request from 'supertest';
describe('Authentication API', () => {
  it('should return health check without auth', async () => {
    const res = await request(app)
      .get('/api/health')
      .expect(200);
    
    expect(res.body.status).toBe('OK');
  });
});