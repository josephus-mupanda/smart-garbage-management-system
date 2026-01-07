import { GarbageCategory } from './garbage-category.model';
import { CollectedGarbage } from './collected-garbage.model';

export class GarbageClassificationService {
  static createCategory(data: any) {
    return GarbageCategory.create(data);
  }

  static classify(data: any, userId: string) {
    return CollectedGarbage.create({ ...data, collectedBy: userId });
  }

  static getAllCollected() {
    return CollectedGarbage.findAll({ include: { all: true } });
  }
}
