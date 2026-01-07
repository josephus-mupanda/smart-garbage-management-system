import { Table, Column, Model, ForeignKey, BelongsTo, DataType } from 'sequelize-typescript';
import { User } from './user.model';
import { Role } from './role.model';

@Table({ tableName: 'user_roles' })
export class UserRole extends Model {
  @Column({
    type: DataType.UUID,
    defaultValue: DataType.UUIDV4,
    primaryKey: true,
  })
  id!: string;

  @ForeignKey(() => User)
  @Column({ type: DataType.UUID })
  userId!: string;

  @BelongsTo(() => User)
  user!: User;

  @ForeignKey(() => Role)
  @Column({ type: DataType.UUID })
  roleId!: string;

  @BelongsTo(() => Role, { as: 'role' })
  role!: Role;
}
