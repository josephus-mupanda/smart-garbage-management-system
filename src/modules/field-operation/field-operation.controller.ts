import { Request, Response } from 'express';
import { FieldOperationService } from './field-operation.service';

export class FieldOperationController {
  static async create(req: Request, res: Response) {
    const result = await FieldOperationService.create(req.body, req.user!.id);
    res.status(201).json(result);
  }

  static async getAll(req: Request, res: Response) {
    res.json(await FieldOperationService.findAll());
  }

  static async getById(req: Request, res: Response) {
    res.json(await FieldOperationService.findById(req.params.id));
  }

  static async updateStatus(req: Request, res: Response) {
    const result = await FieldOperationService.updateStatus(req.params.id, req.body.status);
    res.json(result);
  }
}
