import {
  Table,
  Column,
  Model,
  DataType,
  ForeignKey,
  BelongsTo,
  HasMany,
} from 'sequelize-typescript';
import { User } from '../auth/models/user.model';
import { FieldOperationLocation } from './field-operation-location.model';

export type OperationStatus = 'PLANNED' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED';

@Table({ tableName: 'field_operations' })
export class FieldOperation extends Model {
  @Column({
    type: DataType.UUID,
    defaultValue: DataType.UUIDV4,
    primaryKey: true,
  })
  id!: string;

  @Column
  title!: string;

  @Column(DataType.TEXT)
  description?: string;

  @Column({
    type: DataType.ENUM('PLANNED', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED'),
    defaultValue: 'PLANNED',
  })
  status!: OperationStatus;

  // Agent assigned
  @ForeignKey(() => User)
  @Column
  assignedAgentId!: string;

  @BelongsTo(() => User)
  assignedAgent!: User;

  // Created by admin
  @ForeignKey(() => User)
  @Column
  createdBy!: string;

  @BelongsTo(() => User)
  creator!: User;

  @HasMany(() => FieldOperationLocation)
  locations!: FieldOperationLocation[];
}
