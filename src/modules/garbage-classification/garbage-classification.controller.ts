import { Request, Response } from 'express';
import { GarbageClassificationService } from './garbage-classification.service';

export class GarbageClassificationController {
  static async createCategory(req: Request, res: Response) {
    res.status(201).json(await GarbageClassificationService.createCategory(req.body));
  }

  static async classify(req: Request, res: Response) {
    res.status(201).json(await GarbageClassificationService.classify(req.body, req.user!.id));
  }

  static async getAll(req: Request, res: Response) {
    res.json(await GarbageClassificationService.getAllCollected());
  }
}
