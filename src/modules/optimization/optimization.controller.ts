import { Request, Response } from 'express';
import { OptimizationService } from './optimization.service';

export class OptimizationController {
  static async groupByArea(req: Request, res: Response) {
    res.json(await OptimizationService.groupByArea());
  }

  static async optimizedBatches(req: Request, res: Response) {
    const threshold = Number(req.query.distanceKm) || 0.5;
    res.json(await OptimizationService.optimizedBatches(threshold));
  }
}
