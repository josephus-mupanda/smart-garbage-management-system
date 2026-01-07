import { Router } from 'express';
import { CityController } from './city/city.controller';
import { AreaController } from './area/area.controller';
import { authMiddleware, roleMiddleware } from '../../middlewares';

const locationRoutes = Router();

locationRoutes.post('/cities', authMiddleware, roleMiddleware('ADMIN'), CityController.create);
locationRoutes.get('/cities', authMiddleware, CityController.getAll);

locationRoutes.post('/areas', authMiddleware, roleMiddleware('ADMIN'), AreaController.create);
locationRoutes.get('/areas', authMiddleware, AreaController.getAll);

export default locationRoutes;
