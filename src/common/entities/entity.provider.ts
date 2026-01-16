import { OtpModule } from "./otp-module.entity";
import { Otp } from "./otp.entity";
import { User } from "./user.entity";
import { RefreshToken } from "./refresh-token.entity";
import { EcommerceUser } from "./ecommerce-user.entity";
import { Product } from "./product.entity";
import { ProductImage } from "./product-image.entity";
import { Inventory } from "./inventory.entity";
import { Cart } from "./cart.entity";
import { CartItem } from "./cart-item.entity";
import { Order } from "./order.entity";
import { OrderItem } from "./order-item.entity";

import { EcommerceOtp } from "./ecommerce-otp.entity";

export const AllProviders = [
  {
    provide: "USER_REPOSITORY",
    useValue: User,
  },
  {
    provide: "OTP_REPOSITORY",
    useValue: Otp,
  },
  {
    provide: "ECOMMERCE_OTP_REPOSITORY",
    useValue: EcommerceOtp,
  },
  {
    provide: "OTP_MODULE_REPOSITORY",
    useValue: OtpModule,
  },
  {
    provide: "REFRESH_TOKEN_REPOSITORY",
    useValue: RefreshToken,
  },
  {
    provide: "ECOMMERCE_USER_REPOSITORY",
    useValue: EcommerceUser,
  },
  {
    provide: "PRODUCT_REPOSITORY",
    useValue: Product,
  },
  {
    provide: "PRODUCT_IMAGE_REPOSITORY",
    useValue: ProductImage,
  },
  {
    provide: "INVENTORY_REPOSITORY",
    useValue: Inventory,
  },
  {
    provide: "CART_REPOSITORY",
    useValue: Cart,
  },
  {
    provide: "CART_ITEM_REPOSITORY",
    useValue: CartItem,
  },
  {
    provide: "ORDER_REPOSITORY",
    useValue: Order,
  },
  {
    provide: "ORDER_ITEM_REPOSITORY",
    useValue: OrderItem,
  },
];
