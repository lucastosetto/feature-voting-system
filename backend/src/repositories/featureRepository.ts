import { PrismaClient } from '@prisma/client';
import { Feature, CreateFeatureRequest } from '../types/feature';

export class FeatureRepository {
  private prisma: PrismaClient;

  constructor(prisma: PrismaClient) {
    this.prisma = prisma;
  }

  async findAll(): Promise<Feature[]> {
    return await this.prisma.feature.findMany({
      orderBy: [
        { votes: 'desc' },
        { createdAt: 'desc' }
      ]
    });
  }

  async findById(id: number): Promise<Feature | null> {
    return await this.prisma.feature.findUnique({
      where: { id }
    });
  }

  async create(data: CreateFeatureRequest): Promise<Feature> {
    return await this.prisma.feature.create({
      data: {
        title: data.title,
        description: data.description || null
      }
    });
  }

  async incrementVote(id: number): Promise<Feature | null> {
    try {
      return await this.prisma.feature.update({
        where: { id },
        data: {
          votes: {
            increment: 1
          }
        }
      });
    } catch (error) {
      return null;
    }
  }

  async delete(id: number): Promise<boolean> {
    try {
      await this.prisma.feature.delete({
        where: { id }
      });
      return true;
    } catch (error) {
      return false;
    }
  }
}