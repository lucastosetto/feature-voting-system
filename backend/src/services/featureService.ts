import { FeatureRepository } from '../repositories/featureRepository';
import { Feature, CreateFeatureRequest } from '../types/feature';

export class FeatureService {
  private featureRepository: FeatureRepository;

  constructor(featureRepository: FeatureRepository) {
    this.featureRepository = featureRepository;
  }

  async getAllFeatures(): Promise<Feature[]> {
    return await this.featureRepository.findAll();
  }

  async getFeatureById(id: number): Promise<Feature | null> {
    if (id <= 0) {
      return null;
    }
    return await this.featureRepository.findById(id);
  }

  async createFeature(data: CreateFeatureRequest): Promise<Feature> {
    if (!data.title || data.title.trim().length === 0) {
      throw new Error('Title is required');
    }

    const trimmedData = {
      title: data.title.trim(),
      description: data.description?.trim() || undefined
    };

    return await this.featureRepository.create(trimmedData);
  }

  async voteForFeature(id: number): Promise<Feature | null> {
    if (id <= 0) {
      return null;
    }

    const feature = await this.featureRepository.findById(id);
    if (!feature) {
      return null;
    }

    return await this.featureRepository.incrementVote(id);
  }

  async deleteFeature(id: number): Promise<boolean> {
    if (id <= 0) {
      return false;
    }

    const feature = await this.featureRepository.findById(id);
    if (!feature) {
      return false;
    }

    return await this.featureRepository.delete(id);
  }
}