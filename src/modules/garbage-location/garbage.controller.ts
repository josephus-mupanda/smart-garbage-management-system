import { Request, Response } from 'express';
import { GarbageService } from './garbage.service';

export class GarbageController {
  static async create(req: Request, res: Response) {
    const result = await GarbageService.create(req.body, req.user!.id);
    res.status(201).json(result);
  }

  static async getAll(req: Request, res: Response) {
    res.json(await GarbageService.findAll());
  }

  static async updateStatus(req: Request, res: Response) {
    const result = await GarbageService.updateStatus(req.params.id, req.body.status, req.user!.id);
    res.json(result);
  }
}
