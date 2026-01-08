import { Router } from 'express';
import { GarbageClassificationController } from './garbage-classification.controller';
import { authMiddleware, roleMiddleware } from '../../middlewares';

const garbageClassificationRoutes = Router();

garbageClassificationRoutes.post(
  '/categories',
  authMiddleware,
  roleMiddleware('ADMIN'),
  GarbageClassificationController.createCategory,
);
garbageClassificationRoutes.post(
  '/collect',
  authMiddleware,
  roleMiddleware('ADMIN', 'AGENT'),
  GarbageClassificationController.classify,
);
garbageClassificationRoutes.get('/', authMiddleware, GarbageClassificationController.getAll);

export default garbageClassificationRoutes;
