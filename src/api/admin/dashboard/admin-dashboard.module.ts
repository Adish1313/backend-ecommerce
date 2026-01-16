import { Module } from "@nestjs/common";
import { AdminDashboardService } from "./admin-dashboard.service";
import { AdminDashboardController } from "./admin-dashboard.controller";
import { DatabaseModule } from "../../../common/database/database.module";
import { AllProviders } from "../../../common/entities/entity.provider";

@Module({
  imports: [DatabaseModule],
  controllers: [AdminDashboardController],
  providers: [AdminDashboardService, ...AllProviders],
  exports: [AdminDashboardService],
})
export class AdminDashboardModule {}
