import {
  Column,
  DataType,
  Model,
  Table,
  ForeignKey,
  BelongsTo,
  HasMany,
} from "sequelize-typescript";
import { EcommerceUser } from "./ecommerce-user.entity";
import { OrderItem } from "./order-item.entity";
import {
  OrderStatus,
  PaymentStatus,
} from "../../constants/ecommerce.constants";

@Table({ tableName: "orders", timestamps: true, underscored: true })
export class Order extends Model<Order> {
  @Column({
    type: DataType.UUID,
    defaultValue: DataType.UUIDV4,
    primaryKey: true,
  })
  id: string;

  @Column({
    type: DataType.STRING,
    unique: true,
    allowNull: false,
  })
  orderNumber: string;

  @ForeignKey(() => EcommerceUser)
  @Column({
    type: DataType.UUID,
    allowNull: false,
  })
  userId: string;

  @Column({
    type: DataType.ENUM(...Object.values(OrderStatus)),
    allowNull: false,
    defaultValue: OrderStatus.PLACED,
  })
  status: OrderStatus;

  @Column({
    type: DataType.DECIMAL(10, 2),
    allowNull: false,
  })
  totalAmount: number;

  @Column({
    type: DataType.TEXT,
    allowNull: false,
  })
  shippingAddress: string;

  @Column({
    type: DataType.STRING,
    allowNull: true,
  })
  phone: string;

  @Column({
    type: DataType.STRING,
    allowNull: false,
    defaultValue: "COD",
  })
  paymentMethod: string;

  @Column({
    type: DataType.STRING,
    allowNull: true,
  })
  paymentIntentId: string;

  @Column({
    type: DataType.ENUM(...Object.values(PaymentStatus)),
    allowNull: false,
    defaultValue: PaymentStatus.PENDING,
  })
  paymentStatus: PaymentStatus;

  @Column({
    type: DataType.DATE,
    allowNull: true,
  })
  shippedAt: Date;

  @Column({
    type: DataType.DATE,
    allowNull: true,
  })
  deliveredAt: Date;

  @Column({
    type: DataType.DATE,
    allowNull: true,
  })
  cancelledAt: Date;

  @Column({
    type: DataType.TEXT,
    allowNull: true,
  })
  cancellationReason: string;

  @BelongsTo(() => EcommerceUser)
  user: EcommerceUser;

  @HasMany(() => OrderItem)
  items: OrderItem[];
}
