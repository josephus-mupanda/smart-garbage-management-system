import { Table, Column, Model, DataType, ForeignKey } from 'sequelize-typescript';
import { Area } from '../geography/area/area.model';

@Table({ tableName: 'area_garbage_reports' })
export class AreaGarbageReport extends Model {
  @ForeignKey(() => Area)
  @Column
  areaId!: string;

  @Column(DataType.INTEGER)
  totalLocations!: number;

  @Column(DataType.INTEGER)
  collected!: number;

  @Column(DataType.INTEGER)
  uncollected!: number;
}
