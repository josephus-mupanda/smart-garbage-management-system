import { Router } from 'express';

import authRoutes from '../modules/auth/auth.routes';
import fieldOperationRoutes from '../modules/field-operation/field-operation.routes';
import garbageRoutes from '../modules/garbage-location/garbage.routes';
import garbageClassificationRoutes from '../modules/garbage-classification/garbage-classification.routes';
import locationRoutes from '../modules/geography/geography.routes';
import optimizationRoutes from '../modules/optimization/optimization.routes';
import reportingRoutes from '../modules/reports/reporting.routes';

const router = Router();

router.use('/auth', authRoutes);
router.use('/field-operations', fieldOperationRoutes);
router.use('/garbage', garbageRoutes);
router.use('/garbage-classification', garbageClassificationRoutes);
router.use('/locations', locationRoutes);
router.use('/optimization', optimizationRoutes);
router.use('/reports', reportingRoutes);

export default router;
