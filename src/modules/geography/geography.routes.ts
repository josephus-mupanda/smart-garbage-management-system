import { Router } from 'express';
import { CityController } from './city/city.controller';
import { AreaController } from './area/area.controller';
import { authMiddleware, roleMiddleware } from '../../middlewares';

const router = Router();

router.post('/cities', authMiddleware, roleMiddleware('ADMIN'), CityController.create);
router.get('/cities', authMiddleware, CityController.getAll);

router.post('/areas', authMiddleware, roleMiddleware('ADMIN'), AreaController.create);
router.get('/areas', authMiddleware, AreaController.getAll);

export default router;
