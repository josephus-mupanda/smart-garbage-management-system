import { Router } from 'express';
import { OptimizationController } from './optimization.controller';
import { authMiddleware, roleMiddleware } from '../../middlewares';

const optimizationRoutes = Router();

optimizationRoutes.get(
  '/group-by-area',
  authMiddleware,
  roleMiddleware('ADMIN'),
  OptimizationController.groupByArea,
);
optimizationRoutes.get(
  '/optimized-batches',
  authMiddleware,
  roleMiddleware('ADMIN'),
  OptimizationController.optimizedBatches,
);

export default optimizationRoutes;
