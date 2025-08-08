import express from 'express';
import cors from 'cors';
import { PrismaClient } from '@prisma/client';
import { FeatureRepository } from './repositories/featureRepository';
import { FeatureService } from './services/featureService';
import { FeatureController } from './controllers/featureController';
import { createFeatureRoutes } from './routes/featureRoutes';

export function createApp() {
  const app = express();
  
  // Middleware
  app.use(cors());
  app.use(express.json());
  
  // Initialize dependencies - use environment DATABASE_URL if provided
  const prisma = new PrismaClient();
  const featureRepository = new FeatureRepository(prisma);
  const featureService = new FeatureService(featureRepository);
  const featureController = new FeatureController(featureService);
  
  // Routes
  app.use('/api', createFeatureRoutes(featureController));
  
  // Health check endpoint
  app.get('/health', (req, res) => {
    res.json({ status: 'OK', timestamp: new Date().toISOString() });
  });
  
  // Graceful shutdown
  process.on('SIGINT', async () => {
    console.log('Shutting down gracefully...');
    await prisma.$disconnect();
    process.exit(0);
  });
  
  process.on('SIGTERM', async () => {
    console.log('Shutting down gracefully...');
    await prisma.$disconnect();
    process.exit(0);
  });
  
  return app;
}