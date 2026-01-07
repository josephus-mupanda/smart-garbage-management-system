import { Router } from 'express';
import { FieldOperationController } from './field-operation.controller';
import { authMiddleware, roleMiddleware } from '../../middlewares';

const fieldOperationRoutes = Router();

fieldOperationRoutes.use(authMiddleware);

fieldOperationRoutes.post('/', roleMiddleware('ADMIN'), FieldOperationController.create);
fieldOperationRoutes.get('/', FieldOperationController.getAll);
fieldOperationRoutes.get('/:id', FieldOperationController.getById);
fieldOperationRoutes.patch(
  '/:id/status',
  roleMiddleware('ADMIN'),
  FieldOperationController.updateStatus,
);

export default fieldOperationRoutes;
