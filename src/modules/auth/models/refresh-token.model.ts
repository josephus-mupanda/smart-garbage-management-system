import { Table, Column, Model, DataType, ForeignKey } from 'sequelize-typescript';
import { User } from './user.model';

@Table({ tableName: 'refresh_tokens' })
export class RefreshToken extends Model {
  @Column({ primaryKey: true })
  token!: string;

  @Column(DataType.DATE)
  expiresAt!: Date;

  @Column({ defaultValue: false })
  revoked!: boolean;

  @ForeignKey(() => User)
  @Column
  userId!: string;
}
