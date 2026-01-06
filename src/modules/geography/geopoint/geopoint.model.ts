import { Column, Model, DataType, Table } from 'sequelize-typescript';

@Table({ tableName: 'geo_points', timestamps: false })
export class GeoPoint extends Model {
  @Column(DataType.DOUBLE)
  latitude!: number;

  @Column(DataType.DOUBLE)
  longitude!: number;
}
