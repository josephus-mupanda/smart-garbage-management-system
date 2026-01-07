import { Router } from 'express';
import { GarbageClassificationController } from './garbage-classification.controller';
import { authMiddleware, roleMiddleware } from '../../middlewares';

const router = Router();

router.use(authMiddleware);

router.post('/categories', roleMiddleware('ADMIN'), GarbageClassificationController.createCategory);
router.post('/collect', roleMiddleware('AGENT'), GarbageClassificationController.classify);
router.get('/', GarbageClassificationController.getAll);

export default router;
