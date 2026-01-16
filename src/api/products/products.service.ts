import { Injectable, Inject } from "@nestjs/common";
import { Product } from "../../common/entities/product.entity";
import { ProductImage } from "../../common/entities/product-image.entity";
import { Inventory } from "../../common/entities/inventory.entity";
import { CreateProductDto } from "./dto/create-product.dto";
import { UpdateProductDto } from "./dto/update-product.dto";
import {
  ERROR_MESSAGES,
  SUCCESS_MESSAGES,
  ProductStatus,
} from "../../constants/ecommerce.constants";
import { Op } from "sequelize";
import { returnSuccess, returnError } from "../../common/util/response.handler";

@Injectable()
export class ProductsService {
  constructor(
    @Inject("PRODUCT_REPOSITORY")
    private readonly productRepository: typeof Product,
    @Inject("PRODUCT_IMAGE_REPOSITORY")
    private readonly productImageRepository: typeof ProductImage,
    @Inject("INVENTORY_REPOSITORY")
    private readonly inventoryRepository: typeof Inventory
  ) {}

  async create(createProductDto: CreateProductDto) {
    try {
      const { initialStock, ...productData } = createProductDto;

      // Create product
      const product = await this.productRepository.create(productData);

      // Create inventory record
      await this.inventoryRepository.create({
        productId: product.id,
        quantity: initialStock || 0,
        lowStockThreshold: 10,
      });

      // Fetch product with inventory
      const createdProductResult = await this.findOne(product.id);

      return returnSuccess(
        false,
        SUCCESS_MESSAGES.PRODUCT_CREATED,
        createdProductResult.data
      );
    } catch (error) {
      return returnError(true, error.message || "Error creating product");
    }
  }

  async findAll(filters?: {
    category?: string | string[];
    brand?: string;
    status?: ProductStatus;
    minPrice?: number;
    maxPrice?: number;
    search?: string;
    page?: number;
    limit?: number;
  }) {
    try {
      const page = filters?.page || 1;
      const limit = filters?.limit || 20;
      const offset = (page - 1) * limit;

      const where: any = {};

      if (filters?.category) {
        if (Array.isArray(filters.category)) {
          where.category = { [Op.in]: filters.category };
        } else {
          where.category = filters.category;
        }
      }

      if (filters?.brand) {
        where.brand = filters.brand;
      }

      if (filters?.status) {
        where.status = filters.status;
      } else {
        // Exclude INACTIVE products by default
        where.status = { [Op.ne]: ProductStatus.INACTIVE };
      }

      if (filters?.minPrice || filters?.maxPrice) {
        where.price = {};
        if (filters.minPrice) {
          where.price[Op.gte] = filters.minPrice;
        }
        if (filters.maxPrice) {
          where.price[Op.lte] = filters.maxPrice;
        }
      }

      if (filters?.search) {
        where[Op.or] = [
          { name: { [Op.like]: `%${filters.search}%` } },
          { description: { [Op.like]: `%${filters.search}%` } },
        ];
      }

      const { rows: products, count: total } =
        await this.productRepository.findAndCountAll({
          where,
          include: [
            {
              model: ProductImage,
              as: "images",
              separate: true,
              order: [["isPrimary", "DESC"]],
            },
            {
              model: Inventory,
              as: "inventory",
            },
          ],
          limit,
          offset,
          order: [["createdAt", "DESC"]],
        });

      return returnSuccess(false, SUCCESS_MESSAGES.PRODUCTS_FETCHED, {
        products: products.map((p) => p.toJSON()),
        pagination: {
          total,
          page,
          limit,
          totalPages: Math.ceil(total / limit),
        },
      });
    } catch (error) {
      return returnError(true, error.message || "Error fetching products");
    }
  }

  async findOne(id: string) {
    try {
      const product = await this.productRepository.findByPk(id, {
        include: [
          {
            model: ProductImage,
            as: "images",
            order: [["displayOrder", "ASC"]],
          },
          {
            model: Inventory,
            as: "inventory",
          },
        ],
      });

      if (!product) {
        return returnError(true, ERROR_MESSAGES.PRODUCT_NOT_FOUND);
      }

      return returnSuccess(
        false,
        SUCCESS_MESSAGES.PRODUCT_FETCHED,
        product.toJSON()
      );
    } catch (error) {
      return returnError(true, error.message || "Error fetching product");
    }
  }

  async update(id: string, updateProductDto: UpdateProductDto) {
    try {
      const product = await this.productRepository.findByPk(id);

      if (!product) {
        return returnError(true, ERROR_MESSAGES.PRODUCT_NOT_FOUND);
      }

      await product.update(updateProductDto);

      const updatedProductResult = await this.findOne(id);

      return returnSuccess(
        false,
        SUCCESS_MESSAGES.PRODUCT_UPDATED,
        updatedProductResult.data
      );
    } catch (error) {
      return returnError(true, error.message || "Error updating product");
    }
  }

  async remove(id: string) {
    try {
      const product = await this.productRepository.findByPk(id);

      if (!product) {
        return returnError(true, ERROR_MESSAGES.PRODUCT_NOT_FOUND);
      }

      // Delete associated inventory and images first
      await this.inventoryRepository.destroy({ where: { productId: id } });
      await this.productImageRepository.destroy({ where: { productId: id } });

      // Hard delete the product
      await product.destroy();

      return returnSuccess(false, SUCCESS_MESSAGES.PRODUCT_DELETED, null);
    } catch (error) {
      return returnError(true, error.message || "Error deleting product");
    }
  }

  async addImage(
    productId: string,
    imageUrl: string,
    isPrimary: boolean = false
  ) {
    try {
      const product = await this.productRepository.findByPk(productId);

      if (!product) {
        return returnError(true, ERROR_MESSAGES.PRODUCT_NOT_FOUND);
      }

      // If this is primary, unset other primary images
      if (isPrimary) {
        await this.productImageRepository.update(
          { isPrimary: false },
          { where: { productId } }
        );
      }

      // Get current max display order
      const maxOrder = (await this.productImageRepository.max("displayOrder", {
        where: { productId },
      })) as number;

      const image = await this.productImageRepository.create({
        productId,
        imageUrl,
        isPrimary,
        displayOrder: (maxOrder || 0) + 1,
      });

      return returnSuccess(false, SUCCESS_MESSAGES.IMAGE_ADDED, image.toJSON());
    } catch (error) {
      return returnError(true, error.message || "Error adding image");
    }
  }

  async removeImage(imageId: string) {
    try {
      const image = await this.productImageRepository.findByPk(imageId);

      if (!image) {
        return returnError(true, ERROR_MESSAGES.IMAGE_NOT_FOUND);
      }

      await image.destroy();

      return returnSuccess(false, SUCCESS_MESSAGES.IMAGE_REMOVED, null);
    } catch (error) {
      return returnError(true, error.message || "Error removing image");
    }
  }

  async bulkUpdateStatus(productIds: string[], status: ProductStatus) {
    try {
      await this.productRepository.update(
        { status },
        { where: { id: { [Op.in]: productIds } } }
      );

      return returnSuccess(false, SUCCESS_MESSAGES.BULK_PRODUCTS_UPDATED, null);
    } catch (error) {
      return returnError(true, error.message || "Error during bulk update");
    }
  }
}
