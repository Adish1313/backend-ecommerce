import { Module } from "@nestjs/common";
import { AdminInventoryController } from "./admin-inventory.controller";
import { InventoryModule } from "../../inventory/inventory.module";

@Module({
  imports: [InventoryModule],
  controllers: [AdminInventoryController],
})
export class AdminInventoryModule {}
