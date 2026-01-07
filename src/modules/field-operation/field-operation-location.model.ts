import { Table, Column, Model, ForeignKey, BelongsTo } from 'sequelize-typescript';
import { FieldOperation } from './field-operation.model';
import { GarbageLocation } from '../garbage-location/garbage-location.model';

@Table({ tableName: 'field_operation_locations' })
export class FieldOperationLocation extends Model {
  @ForeignKey(() => FieldOperation)
  @Column
  fieldOperationId!: string;

  @BelongsTo(() => FieldOperation)
  fieldOperation!: FieldOperation;

  @ForeignKey(() => GarbageLocation)
  @Column
  garbageLocationId!: string;

  @BelongsTo(() => GarbageLocation)
  garbageLocation!: GarbageLocation;
}
