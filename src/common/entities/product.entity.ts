import {
  Column,
  DataType,
  Model,
  Table,
  HasMany,
  HasOne,
} from "sequelize-typescript";
import { ProductStatus } from "../../constants/ecommerce.constants";
import { ProductImage } from "./product-image.entity";
import { Inventory } from "./inventory.entity";
import { CartItem } from "./cart-item.entity";
import { OrderItem } from "./order-item.entity";

@Table({ tableName: "products", timestamps: true, underscored: true })
export class Product extends Model<Product> {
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
    type: DataType.TEXT,
    allowNull: true,
  })
  description: string;

  @Column({
    type: DataType.DECIMAL(10, 2),
    allowNull: false,
    validate: {
      min: 0,
    },
  })
  price: number;

  @Column({
    type: DataType.STRING,
    allowNull: true,
  })
  category: string;

  @Column({
    type: DataType.STRING,
    allowNull: true,
  })
  brand: string;

  @Column({
    type: DataType.ENUM(...Object.values(ProductStatus)),
    allowNull: false,
    defaultValue: ProductStatus.ACTIVE,
  })
  status: ProductStatus;

  @HasMany(() => ProductImage)
  images: ProductImage[];

  @HasOne(() => Inventory)
  inventory: Inventory;

  @HasMany(() => CartItem)
  cartItems: CartItem[];

  @HasMany(() => OrderItem)
  orderItems: OrderItem[];
}
