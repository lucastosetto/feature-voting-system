import { Request, Response } from 'express';
import { FeatureService } from '../services/featureService';

export class FeatureController {
  private featureService: FeatureService;

  constructor(featureService: FeatureService) {
    this.featureService = featureService;
  }

  getAllFeatures = async (req: Request, res: Response): Promise<void> => {
    try {
      const features = await this.featureService.getAllFeatures();
      res.json(features);
    } catch (error) {
      res.status(500).json({ 
        error: error instanceof Error ? error.message : 'Internal server error' 
      });
    }
  };

  getFeatureById = async (req: Request, res: Response): Promise<void> => {
    try {
      const id = parseInt(req.params.id);
      const feature = await this.featureService.getFeatureById(id);
      
      if (!feature) {
        res.status(404).json({ error: 'Feature not found' });
        return;
      }
      
      res.json(feature);
    } catch (error) {
      res.status(500).json({ 
        error: error instanceof Error ? error.message : 'Internal server error' 
      });
    }
  };

  createFeature = async (req: Request, res: Response): Promise<void> => {
    try {
      const { title, description } = req.body;
      
      const feature = await this.featureService.createFeature({
        title,
        description
      });
      
      res.status(201).json(feature);
    } catch (error) {
      if (error instanceof Error && error.message === 'Title is required') {
        res.status(400).json({ error: error.message });
        return;
      }
      
      res.status(500).json({ 
        error: error instanceof Error ? error.message : 'Internal server error' 
      });
    }
  };

  voteForFeature = async (req: Request, res: Response): Promise<void> => {
    try {
      const id = parseInt(req.params.id);
      const feature = await this.featureService.voteForFeature(id);
      
      if (!feature) {
        res.status(404).json({ error: 'Feature not found' });
        return;
      }
      
      res.json(feature);
    } catch (error) {
      res.status(500).json({ 
        error: error instanceof Error ? error.message : 'Internal server error' 
      });
    }
  };

  deleteFeature = async (req: Request, res: Response): Promise<void> => {
    try {
      const id = parseInt(req.params.id);
      const success = await this.featureService.deleteFeature(id);
      
      if (!success) {
        res.status(404).json({ error: 'Feature not found' });
        return;
      }
      
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ 
        error: error instanceof Error ? error.message : 'Internal server error' 
      });
    }
  };
}