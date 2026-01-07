import { Router } from 'express';
import { FieldOperationController } from './field-operation.controller';
import { authMiddleware, roleMiddleware } from '../../middlewares';

const router = Router();

router.use(authMiddleware);

router.post('/', roleMiddleware('ADMIN'), FieldOperationController.create);
router.get('/', FieldOperationController.getAll);
router.get('/:id', FieldOperationController.getById);
router.patch('/:id/status', roleMiddleware('ADMIN'), FieldOperationController.updateStatus);

export default router;
