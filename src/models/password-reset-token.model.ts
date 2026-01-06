import { Table, Column, Model, DataType, ForeignKey } from 'sequelize-typescript';
import { User } from './user.model';

@Table({ tableName: 'password_reset_tokens' })
export class PasswordResetToken extends Model {
  @Column({ primaryKey: true })
  token!: string;

  @Column(DataType.DATE)
  expiresAt!: Date;

  @Column({ defaultValue: false })
  used!: boolean;

  @ForeignKey(() => User)
  @Column
  userId!: string;
}
