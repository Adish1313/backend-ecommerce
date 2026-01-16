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
import { InventoryService } from "../../inventory/inventory.service";
import { UpdateStockDto } from "../../inventory/dto/update-stock.dto";
import { AuthGuard } from "@nestjs/passport";
import { AdminGuard } from "../../../common/jwt/Guards/admin.guard";
import { Response } from "express";
import {
  successResponse,
  failResponse,
} from "../../../common/util/response.handler";

@Controller("admin/inventory")
@UseGuards(AuthGuard("jwt"), AdminGuard)
export class AdminInventoryController {
  constructor(private readonly inventoryService: InventoryService) {}

  @Get()
  async getAllInventory(
    @Res() res: Response,
    @Query("page") page?: number,
    @Query("limit") limit?: number
  ) {
    try {
      const result = await this.inventoryService.getAllInventory({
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

  @Get(":productId")
  async getInventory(
    @Param("productId") productId: string,
    @Res() res: Response
  ) {
    try {
      const result = await this.inventoryService.getInventory(productId);
      if (result.error) {
        return failResponse(true, result.message, res, result.status);
      }
      return successResponse(result.message, result.data, res, result.status);
    } catch (error) {
      return failResponse(true, error.message, res, 500);
    }
  }

  @Patch(":productId")
  async updateStock(
    @Param("productId") productId: string,
    @Body() updateStockDto: UpdateStockDto,
    @Res() res: Response
  ) {
    try {
      const result = await this.inventoryService.updateStock(
        productId,
        updateStockDto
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
