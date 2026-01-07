import { Router } from 'express';
import { ReportingController } from './reporting.controller';
import { authMiddleware, roleMiddleware } from '../../middlewares';

const router = Router();

router.get('/areas', authMiddleware, roleMiddleware('ADMIN'), ReportingController.areaReports);
router.get('/summary', authMiddleware, roleMiddleware('ADMIN'), ReportingController.summary);

export default router;
