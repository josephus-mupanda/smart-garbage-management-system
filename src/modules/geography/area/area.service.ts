import { Area } from './area.model';

export class AreaService {
  static create(data: { name: string; cityId: string }) {
    return Area.create(data);
  }

  static findAll() {
    return Area.findAll({ include: { all: true } });
  }
}
