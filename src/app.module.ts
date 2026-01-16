import { ConfigModule, ConfigService } from "@nestjs/config";
import { Module } from "@nestjs/common";
import { ThrottlerModule } from "@nestjs/throttler";
import { DatabaseModule } from "./common/database/database.module";
// import { AuthModule } from "./api/auth/auth.module";
import { JwtStrategy } from "./common/jwt/jwt.strategy";
import { APP_GUARD } from "@nestjs/core";
import { UserThrottlerGuard } from "./common/jwt/Guards/user-throttler.guard";
import { RabbitMqModule } from "./common/rabbitMq/rabbit-mq.module";
import { RedisModules } from "./common/redis/redis.module";
// E-commerce modules
import { EcommerceAuthModule } from "./api/ecommerce-auth/ecommerce-auth.module";
import { ProductsModule } from "./api/products/products.module";
import { InventoryModule } from "./api/inventory/inventory.module";
import { CartModule } from "./api/cart/cart.module";
import { OrdersModule } from "./api/orders/orders.module";
import { AdminModule } from "./api/admin/admin.module";
import { UploadModule } from "./api/upload/upload.module";
import { PaymentsModule } from "./api/payments/payments.module";

@Module({
  imports: [
    ConfigModule.forRoot({
      envFilePath: ".env",
      isGlobal: true,
    }),
    ThrottlerModule.forRoot([
      {
        ttl: 1000, // 1 seconds
        limit: 10, // hits
      },
    ]),
    DatabaseModule,
    // AuthModule, // Removed to avoid conflict with EcommerceAuthModule
    // RabbitMqModule,
    RedisModules,
    // E-commerce modules
    EcommerceAuthModule,
    ProductsModule,
    InventoryModule,
    CartModule,
    OrdersModule,
    AdminModule,
    UploadModule,
    PaymentsModule,
  ],
  providers: [
    JwtStrategy,
    {
      provide: APP_GUARD,
      useClass: UserThrottlerGuard, // Custom throttling based on user || ip
    },
    ConfigService,
  ],
  controllers: [],
})
export class AppModule { }
