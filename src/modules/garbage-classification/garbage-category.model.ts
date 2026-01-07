import { Table, Column, Model, DataType } from 'sequelize-typescript';

@Table({ tableName: 'garbage_categories' })
export class GarbageCategory extends Model {
  @Column({
    type: DataType.UUID,
    defaultValue: DataType.UUIDV4,
    primaryKey: true,
  })
  id!: string;

  @Column({ unique: true })
  name!: string; // plastic, organic, metal

  @Column(DataType.TEXT)
  reusePotential?: string;
}
