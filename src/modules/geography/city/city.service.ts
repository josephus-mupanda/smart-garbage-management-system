import { City } from './city.model';

export class CityService {
  static create(name: string) {
    return City.create({ name });
  }

  static findAll() {
    return City.findAll({ include: { all: true } });
  }
}
