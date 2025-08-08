import { FeatureService } from '../../src/services/featureService';
import { FeatureRepository } from '../../src/repositories/featureRepository';
import { Feature } from '../../src/types/feature';

// Mock the repository
jest.mock('../../src/repositories/featureRepository');

describe('FeatureService', () => {
  let featureService: FeatureService;
  let mockFeatureRepository: jest.Mocked<FeatureRepository>;

  const mockFeature: Feature = {
    id: 1,
    title: 'Test Feature',
    description: 'Test Description',
    votes: 0,
    createdAt: new Date('2023-01-01')
  };

  beforeEach(() => {
    mockFeatureRepository = {
      findAll: jest.fn(),
      findById: jest.fn(),
      create: jest.fn(),
      incrementVote: jest.fn(),
      delete: jest.fn(),
    } as any;

    featureService = new FeatureService(mockFeatureRepository);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('getAllFeatures', () => {
    it('should return all features from repository', async () => {
      const features = [mockFeature];
      mockFeatureRepository.findAll.mockResolvedValue(features);

      const result = await featureService.getAllFeatures();

      expect(mockFeatureRepository.findAll).toHaveBeenCalledTimes(1);
      expect(result).toEqual(features);
    });
  });

  describe('getFeatureById', () => {
    it('should return feature when valid ID provided', async () => {
      mockFeatureRepository.findById.mockResolvedValue(mockFeature);

      const result = await featureService.getFeatureById(1);

      expect(mockFeatureRepository.findById).toHaveBeenCalledWith(1);
      expect(result).toEqual(mockFeature);
    });

    it('should return null when invalid ID provided', async () => {
      const result = await featureService.getFeatureById(0);

      expect(mockFeatureRepository.findById).not.toHaveBeenCalled();
      expect(result).toBeNull();
    });

    it('should return null when negative ID provided', async () => {
      const result = await featureService.getFeatureById(-1);

      expect(mockFeatureRepository.findById).not.toHaveBeenCalled();
      expect(result).toBeNull();
    });
  });

  describe('createFeature', () => {
    it('should create feature with valid data', async () => {
      const createData = { title: 'New Feature', description: 'New Description' };
      mockFeatureRepository.create.mockResolvedValue(mockFeature);

      const result = await featureService.createFeature(createData);

      expect(mockFeatureRepository.create).toHaveBeenCalledWith({
        title: 'New Feature',
        description: 'New Description'
      });
      expect(result).toEqual(mockFeature);
    });

    it('should trim whitespace from title and description', async () => {
      const createData = { title: '  Spaced Title  ', description: '  Spaced Description  ' };
      mockFeatureRepository.create.mockResolvedValue(mockFeature);

      await featureService.createFeature(createData);

      expect(mockFeatureRepository.create).toHaveBeenCalledWith({
        title: 'Spaced Title',
        description: 'Spaced Description'
      });
    });

    it('should handle undefined description', async () => {
      const createData = { title: 'Title Only' };
      mockFeatureRepository.create.mockResolvedValue(mockFeature);

      await featureService.createFeature(createData);

      expect(mockFeatureRepository.create).toHaveBeenCalledWith({
        title: 'Title Only',
        description: undefined
      });
    });

    it('should throw error when title is empty', async () => {
      const createData = { title: '', description: 'Description' };

      await expect(featureService.createFeature(createData))
        .rejects.toThrow('Title is required');

      expect(mockFeatureRepository.create).not.toHaveBeenCalled();
    });

    it('should throw error when title is only whitespace', async () => {
      const createData = { title: '   ', description: 'Description' };

      await expect(featureService.createFeature(createData))
        .rejects.toThrow('Title is required');

      expect(mockFeatureRepository.create).not.toHaveBeenCalled();
    });
  });

  describe('voteForFeature', () => {
    it('should increment vote for existing feature', async () => {
      const updatedFeature = { ...mockFeature, votes: 1 };
      mockFeatureRepository.findById.mockResolvedValue(mockFeature);
      mockFeatureRepository.incrementVote.mockResolvedValue(updatedFeature);

      const result = await featureService.voteForFeature(1);

      expect(mockFeatureRepository.findById).toHaveBeenCalledWith(1);
      expect(mockFeatureRepository.incrementVote).toHaveBeenCalledWith(1);
      expect(result).toEqual(updatedFeature);
    });

    it('should return null when feature does not exist', async () => {
      mockFeatureRepository.findById.mockResolvedValue(null);

      const result = await featureService.voteForFeature(1);

      expect(mockFeatureRepository.findById).toHaveBeenCalledWith(1);
      expect(mockFeatureRepository.incrementVote).not.toHaveBeenCalled();
      expect(result).toBeNull();
    });

    it('should return null when invalid ID provided', async () => {
      const result = await featureService.voteForFeature(0);

      expect(mockFeatureRepository.findById).not.toHaveBeenCalled();
      expect(mockFeatureRepository.incrementVote).not.toHaveBeenCalled();
      expect(result).toBeNull();
    });
  });

  describe('deleteFeature', () => {
    it('should delete existing feature', async () => {
      mockFeatureRepository.findById.mockResolvedValue(mockFeature);
      mockFeatureRepository.delete.mockResolvedValue(true);

      const result = await featureService.deleteFeature(1);

      expect(mockFeatureRepository.findById).toHaveBeenCalledWith(1);
      expect(mockFeatureRepository.delete).toHaveBeenCalledWith(1);
      expect(result).toBe(true);
    });

    it('should return false when feature does not exist', async () => {
      mockFeatureRepository.findById.mockResolvedValue(null);

      const result = await featureService.deleteFeature(1);

      expect(mockFeatureRepository.findById).toHaveBeenCalledWith(1);
      expect(mockFeatureRepository.delete).not.toHaveBeenCalled();
      expect(result).toBe(false);
    });

    it('should return false when invalid ID provided', async () => {
      const result = await featureService.deleteFeature(-1);

      expect(mockFeatureRepository.findById).not.toHaveBeenCalled();
      expect(mockFeatureRepository.delete).not.toHaveBeenCalled();
      expect(result).toBe(false);
    });
  });
});