import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  UseGuards,
  Res,
} from "@nestjs/common";
import { CartService } from "./cart.service";
import { AddToCartDto } from "./dto/add-to-cart.dto";
import { UpdateCartItemDto } from "./dto/update-cart-item.dto";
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

@Controller("cart")
@UseGuards(AuthGuard("jwt"), RolesGuard)
@Roles(UserRole.USER)
export class CartController {
  constructor(private readonly cartService: CartService) {}

  @Get()
  async getCart(@CurrentUser() user: any, @Res() res: Response) {
    try {
      const result = await this.cartService.getCart(user.id);
      if (result.error) {
        return failResponse(true, result.message, res, result.status);
      }
      return successResponse(result.message, result.data, res, result.status);
    } catch (error) {
      return failResponse(true, error.message, res, 500);
    }
  }

  @Post("items")
  async addItem(
    @CurrentUser() user: any,
    @Body() addToCartDto: AddToCartDto,
    @Res() res: Response
  ) {
    try {
      const result = await this.cartService.addItem(user.id, addToCartDto);
      if (result.error) {
        return failResponse(true, result.message, res, result.status);
      }
      return successResponse(result.message, result.data, res, result.status);
    } catch (error) {
      return failResponse(true, error.message, res, 500);
    }
  }

  @Patch("items/:id")
  async updateItem(
    @CurrentUser() user: any,
    @Param("id") id: string,
    @Body() updateCartItemDto: UpdateCartItemDto,
    @Res() res: Response
  ) {
    try {
      const result = await this.cartService.updateItem(
        user.id,
        id,
        updateCartItemDto
      );
      if (result.error) {
        return failResponse(true, result.message, res, result.status);
      }
      return successResponse(result.message, result.data, res, result.status);
    } catch (error) {
      return failResponse(true, error.message, res, 500);
    }
  }

  @Delete("items/:id")
  async removeItem(
    @CurrentUser() user: any,
    @Param("id") id: string,
    @Res() res: Response
  ) {
    try {
      const result = await this.cartService.removeItem(user.id, id);
      if (result.error) {
        return failResponse(true, result.message, res, result.status);
      }
      return successResponse(result.message, result.data, res, result.status);
    } catch (error) {
      return failResponse(true, error.message, res, 500);
    }
  }

  @Delete()
  async clearCart(@CurrentUser() user: any, @Res() res: Response) {
    try {
      const result = await this.cartService.clearCart(user.id);
      if (result.error) {
        return failResponse(true, result.message, res, result.status);
      }
      return successResponse(result.message, result.data, res, result.status);
    } catch (error) {
      return failResponse(true, error.message, res, 500);
    }
  }
}
