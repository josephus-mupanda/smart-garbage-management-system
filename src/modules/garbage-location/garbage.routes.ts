import { Router } from 'express';
import { GarbageController } from './garbage.controller';
import { authMiddleware, roleMiddleware } from '../../middlewares';

const garbageRoutes = Router();

garbageRoutes.post('/', authMiddleware, roleMiddleware('ADMIN', 'AGENT'), GarbageController.create);
garbageRoutes.get('/', authMiddleware, GarbageController.getAll);
garbageRoutes.patch(
  '/:id/status',
  authMiddleware,
  roleMiddleware('ADMIN', 'AGENT'),
  GarbageController.updateStatus,
);

export default garbageRoutes;
