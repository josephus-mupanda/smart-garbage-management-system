import { User } from '../auth/models';
import { Area } from '../geography/area/area.model';
import { GarbageLocation } from './garbage-location.model';
import { GarbageStatusHistory } from './garbage-status-history.model';

export class GarbageService {
  static create(data: any, userId: string) {
    return GarbageLocation.create({ ...data, createdBy: userId });
  }

  static findAll() {
    // return GarbageLocation.findAll({ include: { all: true } });
    return GarbageLocation.findAll({
      include: [
        {
          model: Area,
        },
        {
          model: User,
          attributes: {
            exclude: ['password'],
          },
        },
      ],
    });
  }

  static async updateStatus(id: string, newStatus: string, userId: string) {
    const location = await GarbageLocation.findByPk(id);
    if (!location) throw new Error('Not found');

    await GarbageStatusHistory.create({
      garbageLocationId: id,
      oldStatus: location.status,
      newStatus,
      changedBy: userId,
      changedAt: new Date(),
    });

    location.status = newStatus as any;
    return location.save();
  }
}
