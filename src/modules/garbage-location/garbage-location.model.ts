import {
  Table,
  Column,
  Model,
  DataType,
  ForeignKey,
  BelongsTo,
  HasMany,
} from 'sequelize-typescript';
import { Area } from '../geography/area/area.model';
import { User } from '../auth/models/user.model';
import { GarbageStatusHistory } from './garbage-status-history.model';

export type GarbageStatus = 'REPORTED' | 'INSPECTED' | 'COLLECTED';

@Table({ tableName: 'garbage_locations' })
export class GarbageLocation extends Model {
  @Column({
    type: DataType.UUID,
    primaryKey: true,
    defaultValue: DataType.UUIDV4,
  })
  id!: string;

  @Column(DataType.TEXT)
  description!: string;

  @Column(DataType.JSONB)
  coordinates!: { latitude: number; longitude: number };

  @Column({
    type: DataType.ENUM('REPORTED', 'INSPECTED', 'COLLECTED'),
    defaultValue: 'REPORTED',
  })
  status!: GarbageStatus;

  @ForeignKey(() => Area)
  @Column
  areaId!: string;

  @BelongsTo(() => Area)
  area!: Area;

  @ForeignKey(() => User)
  @Column
  createdBy!: string;

  @BelongsTo(() => User)
  creator!: User;

  @HasMany(() => GarbageStatusHistory)
  history!: GarbageStatusHistory[];
}
