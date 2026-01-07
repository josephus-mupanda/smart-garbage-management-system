import { Table, Column, Model, DataType, HasMany } from 'sequelize-typescript';
import { RefreshToken } from './refresh-token.model';

@Table({ tableName: 'users' })
export class User extends Model {
  @Column({ type: DataType.UUID, defaultValue: DataType.UUIDV4, primaryKey: true })
  id!: string;

  @Column({ allowNull: false, unique: true })
  email!: string;

  @Column({ allowNull: false })
  password!: string;

  @Column({ defaultValue: false })
  isEmailVerified!: boolean;

  @Column({ defaultValue: true })
  isActive!: boolean;

  @HasMany(() => RefreshToken)
  refreshTokens!: RefreshToken[];
}
