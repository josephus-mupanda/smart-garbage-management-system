import { Request, Response } from 'express';
import { AreaService } from './area.service';

export class AreaController {
  static async create(req: Request, res: Response) {
    const area = await AreaService.create(req.body);
    res.status(201).json(area);
  }

  static async getAll(req: Request, res: Response) {
    const areas = await AreaService.findAll();
    res.json(areas);
  }
}
