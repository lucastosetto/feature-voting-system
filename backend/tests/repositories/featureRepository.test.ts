import { PrismaClient } from '@prisma/client';
import { FeatureRepository } from '../../src/repositories/featureRepository';

const prisma = new PrismaClient({
  datasources: {
    db: {
      url: 'file:./test.db'
    }
  }
});

describe('FeatureRepository', () => {
  let featureRepository: FeatureRepository;

  beforeAll(async () => {
    featureRepository = new FeatureRepository(prisma);
    // Ensure database is ready
    await prisma.$connect();
  });

  beforeEach(async () => {
    // Clean up before each test
    await prisma.feature.deleteMany();
  });

  afterAll(async () => {
    await prisma.feature.deleteMany();
    await prisma.$disconnect();
  });

  describe('findAll', () => {
    it('should return empty array when no features exist', async () => {
      const result = await featureRepository.findAll();
      expect(result).toEqual([]);
    });

    it('should return all features sorted by votes DESC then createdAt DESC', async () => {
      // Create test features with different votes and timestamps
      const feature1 = await prisma.feature.create({
        data: { title: 'Feature 1', description: 'Desc 1', votes: 5 }
      });
      
      const feature2 = await prisma.feature.create({
        data: { title: 'Feature 2', description: 'Desc 2', votes: 10 }
      });
      
      const feature3 = await prisma.feature.create({
        data: { title: 'Feature 3', description: 'Desc 3', votes: 5 }
      });

      const result = await featureRepository.findAll();

      expect(result).toHaveLength(3);
      // Should be sorted by votes DESC, then by createdAt DESC
      expect(result[0].votes).toBe(10); // feature2
      expect(result[1].votes).toBe(5);  // feature3 (more recent)
      expect(result[2].votes).toBe(5);  // feature1 (older)
      expect(result[0].id).toBe(feature2.id);
    });
  });

  describe('findById', () => {
    it('should return feature when it exists', async () => {
      const created = await prisma.feature.create({
        data: { title: 'Test Feature', description: 'Test Description' }
      });

      const result = await featureRepository.findById(created.id);

      expect(result).not.toBeNull();
      expect(result!.id).toBe(created.id);
      expect(result!.title).toBe('Test Feature');
      expect(result!.description).toBe('Test Description');
      expect(result!.votes).toBe(0);
    });

    it('should return null when feature does not exist', async () => {
      const result = await featureRepository.findById(999);
      expect(result).toBeNull();
    });
  });

  describe('create', () => {
    it('should create feature with title and description', async () => {
      const createData = {
        title: 'New Feature',
        description: 'Feature Description'
      };

      const result = await featureRepository.create(createData);

      expect(result.id).toBeDefined();
      expect(result.title).toBe('New Feature');
      expect(result.description).toBe('Feature Description');
      expect(result.votes).toBe(0);
      expect(result.createdAt).toBeInstanceOf(Date);
    });

    it('should create feature with undefined description', async () => {
      const createData = {
        title: 'Feature Without Description',
        description: undefined
      };

      const result = await featureRepository.create(createData);

      expect(result.title).toBe('Feature Without Description');
      expect(result.description).toBeNull();
      expect(result.votes).toBe(0);
    });

    it('should persist feature in database', async () => {
      const createData = {
        title: 'Persistent Feature',
        description: 'Should be saved'
      };

      const created = await featureRepository.create(createData);
      const found = await prisma.feature.findUnique({
        where: { id: created.id }
      });

      expect(found).not.toBeNull();
      expect(found!.title).toBe('Persistent Feature');
    });
  });

  describe('incrementVote', () => {
    it('should increment vote count for existing feature', async () => {
      const feature = await prisma.feature.create({
        data: { title: 'Votable Feature', votes: 3 }
      });

      const result = await featureRepository.incrementVote(feature.id);

      expect(result).not.toBeNull();
      expect(result!.votes).toBe(4);
      expect(result!.id).toBe(feature.id);
    });

    it('should return null when feature does not exist', async () => {
      const result = await featureRepository.incrementVote(999);
      expect(result).toBeNull();
    });

    it('should persist vote increment in database', async () => {
      const feature = await prisma.feature.create({
        data: { title: 'Test Feature', votes: 0 }
      });

      await featureRepository.incrementVote(feature.id);

      const updated = await prisma.feature.findUnique({
        where: { id: feature.id }
      });

      expect(updated!.votes).toBe(1);
    });
  });

  describe('delete', () => {
    it('should delete existing feature and return true', async () => {
      const feature = await prisma.feature.create({
        data: { title: 'Feature to Delete' }
      });

      const result = await featureRepository.delete(feature.id);

      expect(result).toBe(true);

      const found = await prisma.feature.findUnique({
        where: { id: feature.id }
      });
      expect(found).toBeNull();
    });

    it('should return false when feature does not exist', async () => {
      const result = await featureRepository.delete(999);
      expect(result).toBe(false);
    });
  });
});