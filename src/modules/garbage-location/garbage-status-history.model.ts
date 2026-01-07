import { Table, Column, Model, DataType, ForeignKey } from 'sequelize-typescript';
import { GarbageLocation } from './garbage-location.model';
import { User } from '../auth/models/user.model';

@Table({ tableName: 'garbage_status_history' })
export class GarbageStatusHistory extends Model {
  @Column({
    type: DataType.UUID,
    primaryKey: true,
    defaultValue: DataType.UUIDV4,
  })
  id!: string;

  @ForeignKey(() => GarbageLocation)
  @Column
  garbageLocationId!: string;

  @Column
  oldStatus!: string;

  @Column
  newStatus!: string;

  @ForeignKey(() => User)
  @Column
  changedBy!: string;

  @Column(DataType.DATE)
  changedAt!: Date;
}
