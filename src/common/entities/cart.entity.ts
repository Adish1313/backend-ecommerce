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
import { CartItem } from "./cart-item.entity";


@Table({ tableName: "carts", timestamps: true, underscored: true })
export class Cart extends Model<Cart> {
  @Column({
    type: DataType.UUID,
    defaultValue: DataType.UUIDV4,
    primaryKey: true,
  })
  id: string;

  @ForeignKey(() => EcommerceUser)
  @Column({
    type: DataType.UUID,
    allowNull: false,
    unique: true, // One cart per user
  })
  userId: string;

  @BelongsTo(() => EcommerceUser)
  user: EcommerceUser;

  @HasMany(() => CartItem)
  items: CartItem[];

  // Calculate total cart value
  get totalAmount(): number {
    if (!this.items || this.items.length === 0) return 0;
    return this.items.reduce((total, item) => {
      return total + item.price * item.quantity;
    }, 0);
  }

  // Get total items count
  get totalItems(): number {
    if (!this.items || this.items.length === 0) return 0;
    return this.items.reduce((total, item) => total + item.quantity, 0);
  }
}
