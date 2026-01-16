import { Module } from "@nestjs/common";
import { CartService } from "./cart.service";
import { CartController } from "./cart.controller";
import { DatabaseModule } from "../../common/database/database.module";
import { AllProviders } from "../../common/entities/entity.provider";
import { InventoryModule } from "../inventory/inventory.module";

@Module({
  imports: [DatabaseModule, InventoryModule],
  controllers: [CartController],
  providers: [CartService, ...AllProviders],
  exports: [CartService],
})
export class CartModule {}
