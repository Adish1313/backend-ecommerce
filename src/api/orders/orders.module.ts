import { Module } from "@nestjs/common";
import { OrdersService } from "./orders.service";
import { OrdersController } from "./orders.controller";
import { DatabaseModule } from "../../common/database/database.module";
import { AllProviders } from "../../common/entities/entity.provider";
import { CartModule } from "../cart/cart.module";
import { InventoryModule } from "../inventory/inventory.module";

@Module({
  imports: [DatabaseModule, CartModule, InventoryModule],
  controllers: [OrdersController],
  providers: [OrdersService, ...AllProviders],
  exports: [OrdersService],
})
export class OrdersModule {}
