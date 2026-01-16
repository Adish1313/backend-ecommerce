import {
  Column,
  DataType,
  Model,
  Table,
  ForeignKey,
  BelongsTo,
} from "sequelize-typescript";
import { Product } from "./product.entity";

@Table({ tableName: "inventory", timestamps: true, underscored: true })
export class Inventory extends Model<Inventory> {
  @Column({
    type: DataType.UUID,
    defaultValue: DataType.UUIDV4,
    primaryKey: true,
  })
  id: string;

  @ForeignKey(() => Product)
  @Column({
    type: DataType.UUID,
    allowNull: false,
    unique: true,
  })
  productId: string;

  @Column({
    type: DataType.INTEGER,
    allowNull: false,
    defaultValue: 0,
    validate: {
      min: 0,
    },
  })
  quantity: number;

  @Column({
    type: DataType.INTEGER,
    allowNull: false,
    defaultValue: 10,
  })
  lowStockThreshold: number;

  @BelongsTo(() => Product)
  product: Product;

  // Check if product is in stock
  get isInStock(): boolean {
    return this.quantity > 0;
  }

  // Check if stock is low
  get isLowStock(): boolean {
    return this.quantity > 0 && this.quantity <= this.lowStockThreshold;
  }
}
