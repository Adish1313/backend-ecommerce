import { Injectable, Inject } from "@nestjs/common";
import { EcommerceUser } from "../../../common/entities/ecommerce-user.entity";
import { Product } from "../../../common/entities/product.entity";
import { Order } from "../../../common/entities/order.entity";
import { OrderItem } from "../../../common/entities/order-item.entity";
import { Inventory } from "../../../common/entities/inventory.entity";
import { OrderStatus } from "../../../constants/ecommerce.constants";
import { Op } from "sequelize";
import {
  returnSuccess,
  returnError,
} from "../../../common/util/response.handler";

import {
  ERROR_MESSAGES,
  SUCCESS_MESSAGES,
} from "../../../constants/ecommerce.constants";

@Injectable()
export class AdminDashboardService {
  constructor(
    @Inject("ECOMMERCE_USER_REPOSITORY")
    private readonly userRepository: typeof EcommerceUser,
    @Inject("PRODUCT_REPOSITORY")
    private readonly productRepository: typeof Product,
    @Inject("ORDER_REPOSITORY")
    private readonly orderRepository: typeof Order,
    @Inject("ORDER_ITEM_REPOSITORY")
    private readonly orderItemRepository: typeof OrderItem,
    @Inject("INVENTORY_REPOSITORY")
    private readonly inventoryRepository: typeof Inventory
  ) {}

  async getOverviewStats() {
    try {
      const [
        totalUsers,
        totalProducts,
        totalOrders,
        pendingOrders,
        lowStockProducts,
      ] = await Promise.all([
        this.userRepository.count({ where: { role: "USER" } }),
        this.productRepository.count(),
        this.orderRepository.count(),
        this.orderRepository.count({ where: { status: OrderStatus.PLACED } }),
        this.inventoryRepository.count({
          where: {
            quantity: {
              [Op.lte]: 10,
              [Op.gt]: 0,
            },
          },
        }),
      ]);

      // Calculate total revenue
      const orders = await this.orderRepository.findAll({
        where: { status: { [Op.ne]: OrderStatus.CANCELLED } },
        attributes: ["totalAmount"],
      });

      const totalRevenue = orders.reduce(
        (sum, order) => sum + Number(order.totalAmount),
        0
      );

      return returnSuccess(false, SUCCESS_MESSAGES.STATS_FETCHED, {
        totalUsers,
        totalProducts,
        totalOrders,
        pendingOrders,
        lowStockProducts,
        totalRevenue: totalRevenue.toFixed(2),
      });
    } catch (error) {
      return returnError(
        true,
        error.message || "Error fetching overview stats"
      );
    }
  }

  async getRecentOrders(limit: number = 10) {
    try {
      const orders = await this.orderRepository.findAll({
        include: [
          {
            model: EcommerceUser,
            as: "user",
            attributes: ["id", "name", "email"],
          },
        ],
        limit,
        order: [["createdAt", "DESC"]],
      });

      return returnSuccess(
        false,
        SUCCESS_MESSAGES.RECENT_ORDERS_FETCHED,
        orders.map((o) => o.toJSON())
      );
    } catch (error) {
      return returnError(true, error.message || "Error fetching recent orders");
    }
  }

  async getSalesStats(period: "week" | "month" | "year" = "month") {
    try {
      const now = new Date();
      let startDate: Date;

      switch (period) {
        case "week":
          startDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
          break;
        case "month":
          startDate = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
          break;
        case "year":
          startDate = new Date(now.getTime() - 365 * 24 * 60 * 60 * 1000);
          break;
      }

      const orders = await this.orderRepository.findAll({
        where: {
          createdAt: { [Op.gte]: startDate },
          status: { [Op.ne]: OrderStatus.CANCELLED },
        },
        attributes: ["totalAmount", "createdAt", "status"],
      });

      const totalSales = orders.reduce(
        (sum, order) => sum + Number(order.totalAmount),
        0
      );

      const ordersByStatus = {
        placed: orders.filter((o) => o.status === OrderStatus.PLACED).length,
        shipped: orders.filter((o) => o.status === OrderStatus.SHIPPED).length,
        delivered: orders.filter((o) => o.status === OrderStatus.DELIVERED)
          .length,
      };

      return returnSuccess(false, SUCCESS_MESSAGES.SALES_STATS_FETCHED, {
        period,
        totalSales: totalSales.toFixed(2),
        totalOrders: orders.length,
        averageOrderValue: orders.length
          ? (totalSales / orders.length).toFixed(2)
          : "0.00",
        ordersByStatus,
      });
    } catch (error) {
      return returnError(true, error.message || "Error fetching sales stats");
    }
  }

  async getTopSellingProducts(limit: number = 10) {
    try {
      const topProducts = await this.orderItemRepository.findAll({
        attributes: [
          "productId",
          "productName",
          [
            this.orderItemRepository.sequelize.fn(
              "SUM",
              this.orderItemRepository.sequelize.col("quantity")
            ),
            "totalSold",
          ],
          [
            this.orderItemRepository.sequelize.fn(
              "SUM",
              this.orderItemRepository.sequelize.col("subtotal")
            ),
            "totalRevenue",
          ],
        ],
        group: ["productId", "productName"],
        order: [
          [this.orderItemRepository.sequelize.literal("totalSold"), "DESC"],
        ],
        limit,
        raw: true,
      });

      return returnSuccess(
        false,
        SUCCESS_MESSAGES.TOP_PRODUCTS_FETCHED,
        topProducts
      );
    } catch (error) {
      return returnError(true, error.message || "Error fetching top products");
    }
  }

  async getLowStockProducts(limit: number = 20) {
    try {
      const lowStockProducts = await this.inventoryRepository.findAll({
        where: {
          quantity: {
            [Op.lte]: 10,
          },
        },
        include: [
          {
            model: Product,
            as: "product",
          },
        ],
        order: [["quantity", "ASC"]],
        limit,
      });

      return returnSuccess(
        false,
        SUCCESS_MESSAGES.LOW_STOCK_FETCHED,
        lowStockProducts.map((p) => p.toJSON())
      );
    } catch (error) {
      return returnError(
        true,
        error.message || "Error fetching low stock products"
      );
    }
  }
}
