import { Module } from "@nestjs/common";
import { InventoryService } from "./inventory.service";
import { DatabaseModule } from "../../common/database/database.module";
import { AllProviders } from "../../common/entities/entity.provider";

@Module({
  imports: [DatabaseModule],
  controllers: [],
  providers: [InventoryService, ...AllProviders],
  exports: [InventoryService],
})
export class InventoryModule {}
