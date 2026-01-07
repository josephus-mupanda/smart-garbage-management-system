import { Table, Column, Model, DataType, ForeignKey, BelongsTo } from 'sequelize-typescript';
import { GarbageCategory } from './garbage-category.model';
import { GarbageLocation } from '../garbage-location/garbage-location.model';
import { User } from '../auth/models/user.model';

@Table({ tableName: 'collected_garbage' })
export class CollectedGarbage extends Model {
  @Column({
    type: DataType.UUID,
    defaultValue: DataType.UUIDV4,
    primaryKey: true,
  })
  id!: string;

  @ForeignKey(() => GarbageCategory)
  @Column
  categoryId!: string;

  @BelongsTo(() => GarbageCategory)
  category!: GarbageCategory;

  @ForeignKey(() => GarbageLocation)
  @Column
  garbageLocationId!: string;

  @BelongsTo(() => GarbageLocation)
  garbageLocation!: GarbageLocation;

  @Column(DataType.FLOAT)
  quantityKg?: number;

  @ForeignKey(() => User)
  @Column
  collectedBy!: string;

  @BelongsTo(() => User)
  collector!: User;
}
