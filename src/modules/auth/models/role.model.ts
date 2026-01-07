import { Table, Column, Model, DataType, HasMany } from 'sequelize-typescript';
import { UserRole } from './user-role.model';

@Table({ tableName: 'roles' })
export class Role extends Model {
  @Column({
    type: DataType.UUID,
    defaultValue: DataType.UUIDV4,
    primaryKey: true,
  })
  id!: string;

  @Column({ unique: true })
  name!: 'ADMIN' | 'AGENT';

  @HasMany(() => UserRole)
  userRoles!: UserRole[];
}
