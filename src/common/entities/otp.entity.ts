import {
  BelongsTo,
  Column,
  DataType,
  ForeignKey,
  Model,
  Table,
} from 'sequelize-typescript';
import { OtpModule } from './otp-module.entity';
import { User } from './user.entity';

@Table({
  tableName: 'otps',
  timestamps: true,
  underscored: true,
})
export class Otp extends Model {
  @Column({
    type: DataType.UUID,
    defaultValue: DataType.UUIDV4,
    allowNull: false,
    primaryKey: true,
  })
  id: string;

  @ForeignKey(() => User)
  @Column({
    allowNull: false,
    field: 'user_id',
  })
  userId: string;

  @Column({
    allowNull: false,
  })
  otp: string;

  @ForeignKey(() => OtpModule)
  @Column({
    allowNull: false,
    field: 'otp_module_id',
  })
  otpModuleId: string;

  @Column({
    type: DataType.INTEGER,
    defaultValue: 0,
    field: 'otp_retry_count',
  })
  otpRetryCount: number;

  @Column({
    type: DataType.DATE,
    field: 'expires_at',
    allowNull: true,
  })
  expiresAt: Date;

  @Column({
    type: DataType.BOOLEAN,
    defaultValue: false,
    field: 'is_used',
  })
  isUsed: boolean;

  @Column({
    type: DataType.DATE,
    field: 'created_at',
    defaultValue: new Date(),
  })
  createdAt: string;

  @Column({
    type: DataType.DATE,
    field: 'updated_at',
    defaultValue: new Date(),
  })
  updatedAt: string;
  @BelongsTo(() => OtpModule, {
    foreignKey: 'otp_module_id',
    as: 'otpModule',
  })
  OtpModule: OtpModule;

  @BelongsTo(() => User, {
    foreignKey: 'user_id',
    as: 'user',
  })
  user: User;
}
