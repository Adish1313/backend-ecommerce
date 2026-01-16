import { Table, Column, Model, DataType, HasMany } from "sequelize-typescript";
import { otpModuleEnums } from "../../constants/enums";
import { Otp } from "./otp.entity";

@Table({
  tableName: "otp_modules",
  timestamps: true,
  underscored: true,
})
export class OtpModule extends Model {
  @Column({
    type: DataType.UUID,
    defaultValue: DataType.UUIDV4,
    allowNull: false,
    primaryKey: true,
  })
  id: string;
  @Column({
    type: DataType.ENUM,
    values: otpModuleEnums,
    field: "otp_module",
  })
  otpModule: string;

  @Column({
    type: DataType.INTEGER,
    defaultValue: 1,
    field: "max_retry_limit",
  })
  maxRetryLimit: number;

  @Column({
    type: DataType.INTEGER,
    defaultValue: 1,
    field: "is_active",
  })
  isActive: number;

  @Column({
    type: DataType.DATE,
    field: "created_at",
  })
  createdAt: string;

  @Column({
    type: DataType.DATE,
    field: "updated_at",
  })
  updatedAt: string;
  @HasMany(() => Otp, "otp_module_id")
  otp: Otp;
}
