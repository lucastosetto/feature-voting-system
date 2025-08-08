import { Router } from 'express';
import { FeatureController } from '../controllers/featureController';

export function createFeatureRoutes(featureController: FeatureController): Router {
  const router = Router();

  router.get('/features', featureController.getAllFeatures);
  router.get('/features/:id', featureController.getFeatureById);
  router.post('/features', featureController.createFeature);
  router.post('/features/:id/vote', featureController.voteForFeature);
  router.delete('/features/:id', featureController.deleteFeature);

  return router;
}