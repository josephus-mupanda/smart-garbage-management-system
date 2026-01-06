import { Table, Column, Model, DataType, ForeignKey } from 'sequelize-typescript';
import { User } from './user.model';

@Table({ tableName: 'email_verification_tokens' })
export class EmailVerificationToken extends Model {
  @Column({ primaryKey: true })
  token!: string;

  @Column(DataType.DATE)
  expiresAt!: Date;

  @Column({ defaultValue: false })
  verified!: boolean;

  @ForeignKey(() => User)
  @Column
  userId!: string;
}
