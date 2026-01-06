import { Request, Response } from 'express';
import { CityService } from './city.service';

export class CityController {
  static async create(req: Request, res: Response) {
    const city = await CityService.create(req.body.name);
    res.status(201).json(city);
  }

  static async getAll(req: Request, res: Response) {
    const cities = await CityService.findAll();
    res.json(cities);
  }
}
