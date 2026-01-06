import { Router } from 'express';
import { GarbageController } from './garbage.controller';
import { authMiddleware, roleMiddleware } from '../../middlewares';

const router = Router();

router.post('/', authMiddleware, roleMiddleware('ADMIN', 'AGENT'), GarbageController.create);
router.get('/', authMiddleware, GarbageController.getAll);
router.patch(
  '/:id/status',
  authMiddleware,
  roleMiddleware('AGENT'),
  GarbageController.updateStatus,
);

export default router;
