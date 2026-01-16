import { Module } from "@nestjs/common";
import { AdminUsersService } from "./admin-users.service";
import { AdminUsersController } from "./admin-users.controller";
import { DatabaseModule } from "../../../common/database/database.module";
import { AllProviders } from "../../../common/entities/entity.provider";

@Module({
  imports: [DatabaseModule],
  controllers: [AdminUsersController],
  providers: [AdminUsersService, ...AllProviders],
  exports: [AdminUsersService],
})
export class AdminUsersModule {}
