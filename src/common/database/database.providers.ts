import { Sequelize } from "sequelize-typescript";
import {
  SEQUELIZE,
  DEVELOPMENT,
  STAGE,
  PRODUCTION,
} from "../../constants/index";
import { databaseConfig } from "./database.config";

import { User } from "../entities/user.entity";
import { Otp } from "../entities/otp.entity";
import { OtpModule } from "../entities/otp-module.entity";
import { RefreshToken } from "../entities/refresh-token.entity";
import { EcommerceUser } from "../entities/ecommerce-user.entity";
import { Product } from "../entities/product.entity";
import { ProductImage } from "../entities/product-image.entity";
import { Inventory } from "../entities/inventory.entity";
import { Cart } from "../entities/cart.entity";
import { CartItem } from "../entities/cart-item.entity";
import { Order } from "../entities/order.entity";
import { OrderItem } from "../entities/order-item.entity";

import { EcommerceOtp } from "../entities/ecommerce-otp.entity";

export const databaseProviders = [
  {
    provide: SEQUELIZE,
    useFactory: async () => {
      let config;
      switch (process.env.NODE_ENV) {
        case DEVELOPMENT:
          config = databaseConfig.dev;
          break;
        case STAGE:
          config = databaseConfig.stage;
          break;
        case PRODUCTION:
          config = databaseConfig.prod;
          break;
        default:
          config = databaseConfig.dev;
      }
      const sequelize = new Sequelize(config);
      sequelize.addModels([
        User,
        Otp,
        OtpModule,
        RefreshToken,
        EcommerceUser,
        EcommerceOtp,
        Product,
        ProductImage,
        Inventory,
        Cart,
        CartItem,
        Order,
        OrderItem,
      ]);
      // Auto-sync schema in development if enabled via env
      if (process.env.DB_AUTO_SYNC === "true") {
        await sequelize.sync({ alter: true });
      }
      return sequelize;
    },
  },
];

class DatabaseProvidersAlt {
  sequelize;
  constructor() {
    let config;
    switch (process.env.NODE_ENV) {
      case DEVELOPMENT:
        config = databaseConfig.dev;
        break;
      case STAGE:
        config = databaseConfig.stage;
        break;
      case PRODUCTION:
        config = databaseConfig.prod;
        break;
      default:
        config = databaseConfig.dev;
    }
    this.sequelize = new Sequelize(config);
  }
}
export default new DatabaseProvidersAlt();
