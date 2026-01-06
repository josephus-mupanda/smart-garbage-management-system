import { Table, Column, Model, DataType, ForeignKey, BelongsTo } from 'sequelize-typescript';
import { City } from '../city/city.model';

@Table({ tableName: 'areas' })
export class Area extends Model {
  @Column({
    type: DataType.UUID,
    primaryKey: true,
    defaultValue: DataType.UUIDV4,
  })
  id!: string;

  @Column({ allowNull: false })
  name!: string;

  @ForeignKey(() => City)
  @Column
  cityId!: string;

  @BelongsTo(() => City)
  city!: City;
}
