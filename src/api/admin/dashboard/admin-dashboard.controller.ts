import { Controller, Get, Query, UseGuards, Res } from "@nestjs/common";
import { AdminDashboardService } from "./admin-dashboard.service";
import { AuthGuard } from "@nestjs/passport";
import { AdminGuard } from "../../../common/jwt/Guards/admin.guard";
import { Response } from "express";
import {
  successResponse,
  failResponse,
} from "../../../common/util/response.handler";

@Controller("admin/dashboard")
@UseGuards(AuthGuard("jwt"), AdminGuard)
export class AdminDashboardController {
  constructor(private readonly adminDashboardService: AdminDashboardService) {}

  @Get("overview")
  async getOverviewStats(@Res() res: Response) {
    try {
      const result = await this.adminDashboardService.getOverviewStats();
      if (result.error) {
        return failResponse(true, result.message, res, result.status);
      }
      return successResponse(result.message, result.data, res, result.status);
    } catch (error) {
      return failResponse(true, error.message, res, 500);
    }
  }

  @Get("recent-orders")
  async getRecentOrders(@Res() res: Response, @Query("limit") limit?: number) {
    try {
      const result = await this.adminDashboardService.getRecentOrders(
        limit ? +limit : 10
      );
      if (result.error) {
        return failResponse(true, result.message, res, result.status);
      }
      return successResponse(result.message, result.data, res, result.status);
    } catch (error) {
      return failResponse(true, error.message, res, 500);
    }
  }

  @Get("sales-stats")
  async getSalesStats(
    @Res() res: Response,
    @Query("period") period?: "week" | "month" | "year"
  ) {
    try {
      const result = await this.adminDashboardService.getSalesStats(
        period || "month"
      );
      if (result.error) {
        return failResponse(true, result.message, res, result.status);
      }
      return successResponse(result.message, result.data, res, result.status);
    } catch (error) {
      return failResponse(true, error.message, res, 500);
    }
  }

  @Get("top-products")
  async getTopSellingProducts(
    @Res() res: Response,
    @Query("limit") limit?: number
  ) {
    try {
      const result = await this.adminDashboardService.getTopSellingProducts(
        limit ? +limit : 10
      );
      if (result.error) {
        return failResponse(true, result.message, res, result.status);
      }
      return successResponse(result.message, result.data, res, result.status);
    } catch (error) {
      return failResponse(true, error.message, res, 500);
    }
  }

  @Get("low-stock")
  async getLowStockProducts(
    @Res() res: Response,
    @Query("limit") limit?: number
  ) {
    try {
      const result = await this.adminDashboardService.getLowStockProducts(
        limit ? +limit : 20
      );
      if (result.error) {
        return failResponse(true, result.message, res, result.status);
      }
      return successResponse(result.message, result.data, res, result.status);
    } catch (error) {
      return failResponse(true, error.message, res, 500);
    }
  }
}
