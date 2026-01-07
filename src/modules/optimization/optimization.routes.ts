import { Router } from 'express';
import { OptimizationController } from './optimization.controller';
import { authMiddleware, roleMiddleware } from '../../middlewares';

const router = Router();

router.use(authMiddleware);
router.use(roleMiddleware('ADMIN'));

router.get('/group-by-area', OptimizationController.groupByArea);
router.get('/optimized-batches', OptimizationController.optimizedBatches);

export default router;
