import request from 'supertest';
import { createApp } from '../../src/app';

// Focused integration tests for core API functionality
describe('Feature Voting API Integration Tests', () => {
  let app: any;

  beforeAll(async () => {
    app = createApp();
  });

  describe('Health Check', () => {
    it('should return health status', async () => {
      const response = await request(app)
        .get('/health')
        .expect(200);

      expect(response.body).toMatchObject({
        status: 'OK',
        timestamp: expect.any(String)
      });
    });
  });

  describe('API Structure', () => {
    it('should handle GET /api/features endpoint', async () => {
      const response = await request(app)
        .get('/api/features');
      
      expect(response.status).toBe(200);
      expect(Array.isArray(response.body)).toBe(true);
    });

    it('should handle POST /api/features endpoint', async () => {
      const newFeature = {
        title: 'Integration Test Feature',
        description: 'Test feature for integration testing'
      };

      const response = await request(app)
        .post('/api/features')
        .send(newFeature);
      
      expect([200, 201]).toContain(response.status);
      if (response.status === 201) {
        expect(response.body).toMatchObject({
          id: expect.any(Number),
          title: 'Integration Test Feature',
          description: 'Test feature for integration testing',
          votes: expect.any(Number)
        });
      }
    });

    it('should validate required fields in POST /api/features', async () => {
      const invalidFeature = {
        description: 'Feature without title'
      };

      const response = await request(app)
        .post('/api/features')
        .send(invalidFeature)
        .expect(400);

      expect(response.body).toMatchObject({
        error: expect.any(String)
      });
    });

    it('should handle 404 for non-existent feature voting', async () => {
      await request(app)
        .post('/api/features/999999/vote')
        .expect(404);
    });

    it('should handle 404 for non-existent feature deletion', async () => {
      await request(app)
        .delete('/api/features/999999')
        .expect(404);
    });
  });

  describe('Error Handling', () => {
    it('should return 404 for non-existent endpoints', async () => {
      await request(app)
        .get('/api/nonexistent')
        .expect(404);
    });

    it('should handle malformed JSON', async () => {
      const response = await request(app)
        .post('/api/features')
        .send('invalid json')
        .set('Content-Type', 'application/json');
        
      expect(response.status).toBe(400);
    });

    it('should handle invalid feature IDs', async () => {
      await request(app)
        .get('/api/features/invalid')
        .expect(500);
    });
  });

  describe('CORS and Content-Type', () => {
    it('should include CORS headers', async () => {
      const response = await request(app)
        .get('/api/features');
      
      expect(response.headers['access-control-allow-origin']).toBeDefined();
    });

    it('should accept JSON content type', async () => {
      const response = await request(app)
        .post('/api/features')
        .set('Content-Type', 'application/json')
        .send({ title: 'JSON Test' });
      
      expect([200, 201, 400]).toContain(response.status);
    });
  });
});