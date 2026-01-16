import { Controller, Get, Param, Query, Res } from "@nestjs/common";
import { ProductsService } from "./products.service";
import { ProductStatus } from "../../constants/ecommerce.constants";
import { Response } from "express";
import {
  successResponse,
  failResponse,
} from "../../common/util/response.handler";

/**
 * ProductsController - Public/User product browsing
 * Admin product management is in AdminProductsController
 */
@Controller("products")
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Get()
  async findAll(
    @Res() res: Response,
    @Query("category") category?: string,
    @Query("brand") brand?: string,
    @Query("status") status?: ProductStatus,
    @Query("minPrice") minPrice?: number,
    @Query("maxPrice") maxPrice?: number,
    @Query("search") search?: string,
    @Query("page") page?: number,
    @Query("limit") limit?: number
  ) {
    try {
      // Only show ACTIVE products to public/users
      const result = await this.productsService.findAll({
        category,
        brand,
        status: status || ProductStatus.ACTIVE,
        minPrice,
        maxPrice,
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
  async findOne(@Param("id") id: string, @Res() res: Response) {
    try {
      const result = await this.productsService.findOne(id);
      if (result.error) {
        return failResponse(true, result.message, res, result.status);
      }
      return successResponse(result.message, result.data, res, result.status);
    } catch (error) {
      return failResponse(true, error.message, res, 500);
    }
  }
}
