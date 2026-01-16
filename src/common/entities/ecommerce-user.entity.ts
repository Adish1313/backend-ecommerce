import {
  Column,
  DataType,
  Model,
  Table,
  HasMany,
  BeforeCreate,
  BeforeUpdate,
} from "sequelize-typescript";
import * as bcrypt from "bcrypt";
import { UserRole } from "../../constants/ecommerce.constants";
import { Cart } from "./cart.entity";
import { Order } from "./order.entity";

@Table({ tableName: "ecommerce_users", timestamps: true, underscored: true })
export class EcommerceUser extends Model<EcommerceUser> {
  @Column({
    type: DataType.UUID,
    defaultValue: DataType.UUIDV4,
    primaryKey: true,
  })
  id: string;

  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  name: string;

  @Column({
    type: DataType.STRING,
    unique: true,
    allowNull: false,
    validate: {
      isEmail: true,
    },
  })
  email: string;

  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  password: string;

  @Column({
    type: DataType.ENUM(...Object.values(UserRole)),
    allowNull: false,
    defaultValue: UserRole.USER,
  })
  role: UserRole;

  @Column({
    type: DataType.STRING,
    allowNull: true,
  })
  phone: string;

  @Column({
    type: DataType.TEXT,
    allowNull: true,
  })
  address: string;

  @Column({
    type: DataType.BOOLEAN,
    defaultValue: true,
  })
  isActive: boolean;

  @Column({
    type: DataType.BOOLEAN,
    defaultValue: false,
  })
  isVerified: boolean;

  @HasMany(() => Cart)
  carts: Cart[];

  @HasMany(() => Order)
  orders: Order[];

  // Hash password before creating or updating
  @BeforeCreate
  @BeforeUpdate
  static async hashPassword(instance: EcommerceUser) {
    if (instance.changed("password")) {
      const salt = await bcrypt.genSalt(10);
      instance.password = await bcrypt.hash(instance.password, salt);
    }
  }

  // Method to validate password
  async validatePassword(password: string): Promise<boolean> {
    return bcrypt.compare(password, this.password);
  }

  // Remove password from JSON response
  toJSON() {
    const values = { ...this.get() };
    delete values.password;
    return values;
  }
}
