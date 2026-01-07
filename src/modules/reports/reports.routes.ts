import { Router } from 'express';
import { ReportingController } from './reporting.controller';
import { authMiddleware, roleMiddleware } from '../../middlewares';

const router = Router();

router.use(authMiddleware);
router.use(roleMiddleware('ADMIN'));

router.get('/areas', ReportingController.areaReports);
router.get('/summary', ReportingController.summary);

export default router;
