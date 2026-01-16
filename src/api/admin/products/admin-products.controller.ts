import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  UseGuards,
  Res,
} from "@nestjs/common";
import { ProductsService } from "../../products/products.service";
import { CreateProductDto } from "../../products/dto/create-product.dto";
import { UpdateProductDto } from "../../products/dto/update-product.dto";
import { AuthGuard } from "@nestjs/passport";
import { AdminGuard } from "../../../common/jwt/Guards/admin.guard";
import { ProductStatus } from "../../../constants/ecommerce.constants";
import { Response } from "express";
import {
  successResponse,
  failResponse,
} from "../../../common/util/response.handler";

@Controller("admin/products")
@UseGuards(AuthGuard("jwt"), AdminGuard)
export class AdminProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Post()
  async create(
    @Body() createProductDto: CreateProductDto,
    @Res() res: Response
  ) {
    try {
      const result = await this.productsService.create(createProductDto);
      if (result.error) {
        return failResponse(true, result.message, res, result.status);
      }
      return successResponse(result.message, result.data, res, result.status);
    } catch (error) {
      return failResponse(true, error.message, res, 500);
    }
  }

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
      const result = await this.productsService.findAll({
        category,
        brand,
        status,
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

  @Patch(":id")
  async update(
    @Param("id") id: string,
    @Body() updateProductDto: UpdateProductDto,
    @Res() res: Response
  ) {
    try {
      const result = await this.productsService.update(id, updateProductDto);
      if (result.error) {
        return failResponse(true, result.message, res, result.status);
      }
      return successResponse(result.message, result.data, res, result.status);
    } catch (error) {
      return failResponse(true, error.message, res, 500);
    }
  }

  @Delete(":id")
  async remove(@Param("id") id: string, @Res() res: Response) {
    try {
      const result = await this.productsService.remove(id);
      if (result.error) {
        return failResponse(true, result.message, res, result.status);
      }
      return successResponse(result.message, result.data, res, result.status);
    } catch (error) {
      return failResponse(true, error.message, res, 500);
    }
  }

  @Post(":id/images")
  async addImage(
    @Param("id") id: string,
    @Body() body: { imageUrl: string; isPrimary?: boolean },
    @Res() res: Response
  ) {
    try {
      const result = await this.productsService.addImage(
        id,
        body.imageUrl,
        body.isPrimary
      );
      if (result.error) {
        return failResponse(true, result.message, res, result.status);
      }
      return successResponse(result.message, result.data, res, result.status);
    } catch (error) {
      return failResponse(true, error.message, res, 500);
    }
  }

  @Delete("images/:imageId")
  async removeImage(@Param("imageId") imageId: string, @Res() res: Response) {
    try {
      const result = await this.productsService.removeImage(imageId);
      if (result.error) {
        return failResponse(true, result.message, res, result.status);
      }
      return successResponse(result.message, result.data, res, result.status);
    } catch (error) {
      return failResponse(true, error.message, res, 500);
    }
  }

  @Post("bulk/update-status")
  async bulkUpdateStatus(
    @Body() body: { productIds: string[]; status: ProductStatus },
    @Res() res: Response
  ) {
    try {
      const result = await this.productsService.bulkUpdateStatus(
        body.productIds,
        body.status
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
