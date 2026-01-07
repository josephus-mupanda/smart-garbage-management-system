import { FieldOperation } from './field-operation.model';
import { FieldOperationLocation } from './field-operation-location.model';

export class FieldOperationService {
  static async create(data: any, adminId: string) {
    const { garbageLocationIds, ...operationData } = data;

    const operation = await FieldOperation.create({
      ...operationData,
      createdBy: adminId,
    });

    if (garbageLocationIds?.length) {
      const links = garbageLocationIds.map((id: string) => ({
        fieldOperationId: operation.id,
        garbageLocationId: id,
      }));
      await FieldOperationLocation.bulkCreate(links);
    }

    return operation;
  }

  static findAll() {
    return FieldOperation.findAll({ include: { all: true } });
  }

  static findById(id: string) {
    return FieldOperation.findByPk(id, { include: { all: true } });
  }

  static async updateStatus(id: string, status: string) {
    const operation = await FieldOperation.findByPk(id);
    if (!operation) throw new Error('Operation not found');

    operation.status = status as any;
    return operation.save();
  }
}
