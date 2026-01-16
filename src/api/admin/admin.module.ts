import { Module } from "@nestjs/common";
import { AdminAuthModule } from "./auth/admin-auth.module";
import { AdminProductsModule } from "./products/admin-products.module";
import { AdminInventoryModule } from "./inventory/admin-inventory.module";
import { AdminOrdersModule } from "./orders/admin-orders.module";
import { AdminUsersModule } from "./users/admin-users.module";
import { AdminDashboardModule } from "./dashboard/admin-dashboard.module";

/**
 * AdminModule - Root module for all admin functionality
 * All admin routes are under /api/admin/*
 * All endpoints require ADMIN role
 */
@Module({
  imports: [
    AdminAuthModule,
    AdminProductsModule,
    AdminInventoryModule,
    AdminOrdersModule,
    AdminUsersModule,
    AdminDashboardModule,
  ],
})
export class AdminModule {}
