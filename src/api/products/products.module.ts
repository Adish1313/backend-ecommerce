import { Module } from "@nestjs/common";
import { ProductsService } from "./products.service";
import { ProductsController } from "./products.controller";
import { DatabaseModule } from "../../common/database/database.module";
import { AllProviders } from "../../common/entities/entity.provider";

@Module({
  imports: [DatabaseModule],
  controllers: [ProductsController],
  providers: [ProductsService, ...AllProviders],
  exports: [ProductsService],
})
export class ProductsModule {}
