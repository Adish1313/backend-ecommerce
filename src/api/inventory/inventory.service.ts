import { Injectable, Inject } from "@nestjs/common";
import { Inventory } from "../../common/entities/inventory.entity";
import { Product } from "../../common/entities/product.entity";
import { UpdateStockDto } from "./dto/update-stock.dto";
import {
  ERROR_MESSAGES,
  SUCCESS_MESSAGES,
} from "../../constants/ecommerce.constants";
import { Sequelize } from "sequelize-typescript";
import { Op } from "sequelize";
import { returnSuccess, returnError } from "../../common/util/response.handler";

@Injectable()
export class InventoryService {
  constructor(
    @Inject("INVENTORY_REPOSITORY")
    private readonly inventoryRepository: typeof Inventory,
    @Inject("PRODUCT_REPOSITORY")
    private readonly productRepository: typeof Product,
    @Inject("SEQUELIZE")
    private readonly sequelize: Sequelize
  ) {}

  async getInventory(productId: string) {
    try {
      const inventory = await this.inventoryRepository.findOne({
        where: { productId },
        include: [
          {
            model: Product,
            as: "product",
          },
        ],
      });

      if (!inventory) {
        return returnError(true, ERROR_MESSAGES.INVENTORY_NOT_FOUND);
      }

      return returnSuccess(
        false,
        SUCCESS_MESSAGES.INVENTORY_FETCHED,
        inventory.toJSON()
      );
    } catch (error) {
      return returnError(true, error.message || "Error fetching inventory");
    }
  }

  async getAllInventory(filters?: { page?: number; limit?: number }) {
    try {
      const page = filters?.page || 1;
      const limit = filters?.limit || 20;
      const offset = (page - 1) * limit;

      const { rows: inventory, count: total } =
        await this.inventoryRepository.findAndCountAll({
          include: [
            {
              model: Product,
              as: "product",
              where: {
                status: { [Op.ne]: "INACTIVE" },
              },
              required: true, // This makes it an INNER JOIN, excluding inventory without active products
            },
          ],
          limit,
          offset,
          order: [["quantity", "ASC"]], // Show low stock first
        });

      return returnSuccess(false, SUCCESS_MESSAGES.INVENTORY_FETCHED, {
        inventory: inventory.map((i) => i.toJSON()),
        pagination: {
          total,
          page,
          limit,
          totalPages: Math.ceil(total / limit),
        },
      });
    } catch (error) {
      return returnError(true, error.message || "Error fetching all inventory");
    }
  }

  async updateStock(productId: string, updateStockDto: UpdateStockDto) {
    try {
      const { quantity } = updateStockDto;

      const inventory = await this.inventoryRepository.findOne({
        where: { productId },
      });

      if (!inventory) {
        return returnError(true, ERROR_MESSAGES.INVENTORY_NOT_FOUND);
      }

      if (quantity < 0) {
        return returnError(true, ERROR_MESSAGES.NEGATIVE_STOCK);
      }

      await inventory.update({ quantity });

      return returnSuccess(
        false,
        SUCCESS_MESSAGES.STOCK_UPDATED,
        inventory.toJSON()
      );
    } catch (error) {
      return returnError(true, error.message || "Error updating stock");
    }
  }

  async checkStock(productId: string, quantity: number): Promise<boolean> {
    try {
      const inventory = await this.inventoryRepository.findOne({
        where: { productId },
      });

      if (!inventory) {
        return false;
      }

      return inventory.quantity >= quantity;
    } catch (error) {
      return false;
    }
  }

  async decrementStock(productId: string, quantity: number) {
    try {
      const inventory = await this.inventoryRepository.findOne({
        where: { productId },
      });

      if (!inventory) {
        return returnError(true, ERROR_MESSAGES.INVENTORY_NOT_FOUND);
      }

      if (inventory.quantity < quantity) {
        return returnError(true, ERROR_MESSAGES.INSUFFICIENT_STOCK);
      }

      const newQuantity = inventory.quantity - quantity;
      await inventory.update({ quantity: newQuantity });

      return returnSuccess(
        false,
        SUCCESS_MESSAGES.STOCK_UPDATED,
        inventory.toJSON()
      );
    } catch (error) {
      return returnError(true, error.message || "Error decrementing stock");
    }
  }

  async incrementStock(productId: string, quantity: number) {
    try {
      const inventory = await this.inventoryRepository.findOne({
        where: { productId },
      });

      if (!inventory) {
        return returnError(true, ERROR_MESSAGES.INVENTORY_NOT_FOUND);
      }

      const newQuantity = inventory.quantity + quantity;
      await inventory.update({ quantity: newQuantity });

      return returnSuccess(
        false,
        SUCCESS_MESSAGES.STOCK_UPDATED,
        inventory.toJSON()
      );
    } catch (error) {
      return returnError(true, error.message || "Error incrementing stock");
    }
  }
}
