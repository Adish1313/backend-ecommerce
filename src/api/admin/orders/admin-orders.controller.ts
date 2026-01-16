import {
  Controller,
  Get,
  Patch,
  Param,
  Body,
  Query,
  UseGuards,
  Res,
} from "@nestjs/common";
import { OrdersService } from "../../orders/orders.service";
import { UpdateOrderStatusDto } from "../../orders/dto/update-order-status.dto";
import { AuthGuard } from "@nestjs/passport";
import { AdminGuard } from "../../../common/jwt/Guards/admin.guard";
import { OrderStatus } from "../../../constants/ecommerce.constants";
import { Response } from "express";
import {
  successResponse,
  failResponse,
} from "../../../common/util/response.handler";

@Controller("admin/orders")
@UseGuards(AuthGuard("jwt"), AdminGuard)
export class AdminOrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Get()
  async getAllOrders(
    @Res() res: Response,
    @Query("status") status?: OrderStatus,
    @Query("search") search?: string,
    @Query("page") page?: number,
    @Query("limit") limit?: number
  ) {
    try {
      const result = await this.ordersService.getAllOrders({
        status,
        search,
        page,
        limit,
      });
      if (result.error) {
        return failResponse(true, result.message, res, result.status);
      }
      return successResponse(result.message, result.data, res, result.status);
    } catch (error) {
      return failResponse(true, error.message, res, 500);
    }
  }

  @Get(":id")
  async getOrderById(@Param("id") id: string, @Res() res: Response) {
    try {
      // Admin can view any order, so we pass a dummy userId
      const result = await this.ordersService.getOrderById("admin", id);
      if (result.error) {
        return failResponse(true, result.message, res, result.status);
      }
      return successResponse(result.message, result.data, res, result.status);
    } catch (error) {
      return failResponse(true, error.message, res, 500);
    }
  }

  @Patch(":id/status")
  async updateOrderStatus(
    @Param("id") id: string,
    @Body() updateOrderStatusDto: UpdateOrderStatusDto,
    @Res() res: Response
  ) {
    try {
      const result = await this.ordersService.updateOrderStatus(
        id,
        updateOrderStatusDto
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
