import request from 'supertest';
import { PrismaClient } from '@prisma/client';
import { createApp } from '../../src/app';

const prisma = new PrismaClient({
  datasources: {
    db: {
      url: 'file:./test.db'
    }
  }
});

describe('Feature Voting API Integration Tests', () => {
  let app: any;

  beforeAll(async () => {
    app = createApp();
    await prisma.$connect();
  });

  beforeEach(async () => {
    // Clean database before each test
    await prisma.feature.deleteMany();
  });

  afterAll(async () => {
    await prisma.feature.deleteMany();
    await prisma.$disconnect();
  });

  describe('GET /api/features', () => {
    it('should return empty array when no features exist', async () => {
      const response = await request(app)
        .get('/api/features')
        .expect(200);

      expect(response.body).toEqual([]);
    });

    it('should return all features sorted by votes DESC', async () => {
      // Create test features
      await prisma.feature.create({
        data: { title: 'Feature 1', description: 'Desc 1', votes: 5 }
      });
      await prisma.feature.create({
        data: { title: 'Feature 2', description: 'Desc 2', votes: 10 }
      });

      const response = await request(app)
        .get('/api/features')
        .expect(200);

      expect(response.body).toHaveLength(2);
      expect(response.body[0].votes).toBe(10);
      expect(response.body[1].votes).toBe(5);
      expect(response.body[0].title).toBe('Feature 2');
    });

    it('should return features with correct structure', async () => {
      await prisma.feature.create({
        data: { title: 'Test Feature', description: 'Test Description', votes: 3 }
      });

      const response = await request(app)
        .get('/api/features')
        .expect(200);

      expect(response.body[0]).toMatchObject({
        id: expect.any(Number),
        title: 'Test Feature',
        description: 'Test Description',
        votes: 3,
        createdAt: expect.any(String)
      });
    });
  });

  describe('GET /api/features/:id', () => {
    it('should return specific feature when it exists', async () => {
      const feature = await prisma.feature.create({
        data: { title: 'Specific Feature', description: 'Specific Description' }
      });

      const response = await request(app)
        .get(`/api/features/${feature.id}`)
        .expect(200);

      expect(response.body.id).toBe(feature.id);
      expect(response.body.title).toBe('Specific Feature');
    });

    it('should return 404 when feature does not exist', async () => {
      const response = await request(app)
        .get('/api/features/999')
        .expect(404);

      expect(response.body).toMatchObject({
        error: 'Feature not found'
      });
    });

    it('should return 500 when invalid ID provided', async () => {
      await request(app)
        .get('/api/features/invalid')
        .expect(500);
    });
  });

  describe('POST /api/features', () => {
    it('should create new feature with valid data', async () => {
      const newFeature = {
        title: 'New Feature',
        description: 'New Description'
      };

      const response = await request(app)
        .post('/api/features')
        .send(newFeature)
        .expect(201);

      expect(response.body).toMatchObject({
        id: expect.any(Number),
        title: 'New Feature',
        description: 'New Description',
        votes: 0,
        createdAt: expect.any(String)
      });

      // Verify it was saved to database
      const saved = await prisma.feature.findUnique({
        where: { id: response.body.id }
      });
      expect(saved).not.toBeNull();
      expect(saved!.title).toBe('New Feature');
    });

    it('should create feature without description', async () => {
      const newFeature = {
        title: 'Title Only Feature'
      };

      const response = await request(app)
        .post('/api/features')
        .send(newFeature)
        .expect(201);

      expect(response.body.title).toBe('Title Only Feature');
      expect(response.body.description).toBeNull();
    });

    it('should return 400 when title is missing', async () => {
      const newFeature = {
        description: 'Description without title'
      };

      const response = await request(app)
        .post('/api/features')
        .send(newFeature)
        .expect(400);

      expect(response.body).toMatchObject({
        error: 'Title is required'
      });
    });

    it('should return 400 when title is empty string', async () => {
      const newFeature = {
        title: '',
        description: 'Empty title'
      };

      const response = await request(app)
        .post('/api/features')
        .send(newFeature)
        .expect(400);

      expect(response.body).toMatchObject({
        error: 'Title is required'
      });
    });
  });

  describe('POST /api/features/:id/vote', () => {
    it('should increment vote count for existing feature', async () => {
      const feature = await prisma.feature.create({
        data: { title: 'Votable Feature', votes: 2 }
      });

      const response = await request(app)
        .post(`/api/features/${feature.id}/vote`)
        .expect(200);

      expect(response.body.id).toBe(feature.id);
      expect(response.body.votes).toBe(3);

      // Verify in database
      const updated = await prisma.feature.findUnique({
        where: { id: feature.id }
      });
      expect(updated!.votes).toBe(3);
    });

    it('should return 404 when feature does not exist', async () => {
      const response = await request(app)
        .post('/api/features/999/vote')
        .expect(404);

      expect(response.body).toMatchObject({
        error: 'Feature not found'
      });
    });

    it('should handle multiple votes correctly', async () => {
      const feature = await prisma.feature.create({
        data: { title: 'Multi-vote Feature', votes: 0 }
      });

      // Vote three times
      await request(app)
        .post(`/api/features/${feature.id}/vote`)
        .expect(200);

      await request(app)
        .post(`/api/features/${feature.id}/vote`)
        .expect(200);

      const response = await request(app)
        .post(`/api/features/${feature.id}/vote`)
        .expect(200);

      expect(response.body.votes).toBe(3);
    });
  });

  describe('DELETE /api/features/:id', () => {
    it('should delete existing feature', async () => {
      const feature = await prisma.feature.create({
        data: { title: 'Feature to Delete' }
      });

      await request(app)
        .delete(`/api/features/${feature.id}`)
        .expect(204);

      // Verify it was deleted
      const deleted = await prisma.feature.findUnique({
        where: { id: feature.id }
      });
      expect(deleted).toBeNull();
    });

    it('should return 404 when feature does not exist', async () => {
      const response = await request(app)
        .delete('/api/features/999')
        .expect(404);

      expect(response.body).toMatchObject({
        error: 'Feature not found'
      });
    });
  });

  describe('GET /health', () => {
    it('should return health check', async () => {
      const response = await request(app)
        .get('/health')
        .expect(200);

      expect(response.body).toMatchObject({
        status: 'OK',
        timestamp: expect.any(String)
      });
    });
  });

  describe('Error handling', () => {
    it('should return 404 for non-existent endpoints', async () => {
      await request(app)
        .get('/api/nonexistent')
        .expect(404);
    });

    it('should handle malformed JSON', async () => {
      await request(app)
        .post('/api/features')
        .send('invalid json')
        .set('Content-Type', 'application/json')
        .expect(400);
    });
  });
});