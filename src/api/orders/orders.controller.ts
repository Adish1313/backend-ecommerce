import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Query,
  UseGuards,
  Res,
} from "@nestjs/common";
import { OrdersService } from "./orders.service";
import { PlaceOrderDto } from "./dto/place-order.dto";
import { AuthGuard } from "@nestjs/passport";
import { RolesGuard } from "../../common/jwt/Guards/roles.guard";
import { Roles } from "../../common/jwt/decorators/roles.decorator";
import { CurrentUser } from "../../common/jwt/decorators/current-user.decorator";
import { UserRole } from "../../constants/ecommerce.constants";
import { Response } from "express";
import {
  successResponse,
  failResponse,
} from "../../common/util/response.handler";

/**
 * OrdersController - User order operations
 * Admin order management is in AdminOrdersController
 */
@Controller("orders")
@UseGuards(AuthGuard("jwt"), RolesGuard)
@Roles(UserRole.USER)
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Post()
  async placeOrder(
    @CurrentUser() user: any,
    @Body() placeOrderDto: PlaceOrderDto,
    @Res() res: Response
  ) {
    try {
      const result = await this.ordersService.placeOrder(
        user.id,
        placeOrderDto
      );
      if (result.error) {
        return failResponse(true, result.message, res, result.status);
      }
      return successResponse(result.message, result.data, res, result.status);
    } catch (error) {
      return failResponse(true, error.message, res, 500);
    }
  }

  @Get()
  async getOrders(
    @CurrentUser() user: any,
    @Res() res: Response,
    @Query("page") page?: number,
    @Query("limit") limit?: number
  ) {
    try {
      const result = await this.ordersService.getUserOrders(user.id, {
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
  async getOrderById(
    @CurrentUser() user: any,
    @Param("id") id: string,
    @Res() res: Response
  ) {
    try {
      const result = await this.ordersService.getOrderById(user.id, id);
      if (result.error) {
        return failResponse(true, result.message, res, result.status);
      }
      return successResponse(result.message, result.data, res, result.status);
    } catch (error) {
      return failResponse(true, error.message, res, 500);
    }
  }

  @Post(":id/cancel")
  async cancelOrder(
    @CurrentUser() user: any,
    @Param("id") id: string,
    @Body("reason") reason: string,
    @Res() res: Response
  ) {
    try {
      const result = await this.ordersService.cancelOrder(user.id, id, reason);
      if (result.error) {
        return failResponse(true, result.message, res, result.status);
      }
      return successResponse(result.message, result.data, res, result.status);
    } catch (error) {
      return failResponse(true, error.message, res, 500);
    }
  }
}
