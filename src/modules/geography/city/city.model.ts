import { Table, Column, Model, DataType, HasMany } from 'sequelize-typescript';
import { Area } from '../area/area.model';

@Table({ tableName: 'cities' })
export class City extends Model {
  @Column({
    type: DataType.UUID,
    primaryKey: true,
    defaultValue: DataType.UUIDV4,
  })
  id!: string;

  @Column({ allowNull: false, unique: true })
  name!: string;

  @HasMany(() => Area)
  areas!: Area[];
}
