import { Request, Response } from 'express';
import { ReportingService } from './reporting.service';

export class ReportingController {
  static async areaReports(req: Request, res: Response) {
    res.json(await ReportingService.generateAreaReports());
  }

  static async summary(req: Request, res: Response) {
    res.json(await ReportingService.operationalSummary());
  }
}
