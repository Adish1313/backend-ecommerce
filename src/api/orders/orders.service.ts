import { Injectable, Inject } from "@nestjs/common";
import { Order } from "../../common/entities/order.entity";
import { OrderItem } from "../../common/entities/order-item.entity";
import { Product } from "../../common/entities/product.entity";
import { EcommerceUser } from "../../common/entities/ecommerce-user.entity";
import { PlaceOrderDto } from "./dto/place-order.dto";
import { UpdateOrderStatusDto } from "./dto/update-order-status.dto";
import {
  ERROR_MESSAGES,
  SUCCESS_MESSAGES,
  OrderStatus,
  PaymentStatus,
} from "../../constants/ecommerce.constants";
import { CartService } from "../cart/cart.service";
import { InventoryService } from "../inventory/inventory.service";
import { Sequelize } from "sequelize-typescript";
import { generateOrderNumber } from "../../common/util/order-number.generator";
import { returnSuccess, returnError } from "../../common/util/response.handler";
import { Op } from "sequelize";

@Injectable()
export class OrdersService {
  constructor(
    @Inject("ORDER_REPOSITORY")
    private readonly orderRepository: typeof Order,
    @Inject("ORDER_ITEM_REPOSITORY")
    private readonly orderItemRepository: typeof OrderItem,
    @Inject("SEQUELIZE")
    private readonly sequelize: Sequelize,
    private readonly cartService: CartService,
    private readonly inventoryService: InventoryService
  ) {}

  // ... (placeOrder, getUserOrders, getOrderById methods remain unchanged)

  async placeOrder(userId: string, placeOrderDto: PlaceOrderDto) {
    const { shippingAddress, phone, paymentMethod, paymentIntentId } =
      placeOrderDto;

    // Start transaction
    const transaction = await this.sequelize.transaction();

    try {
      // Get user's cart
      const cartResult = await this.cartService.getCart(userId);
      const { cart, totalAmount } = cartResult.data;

      if (!cart.items || cart.items.length === 0) {
        await transaction.rollback();
        return returnError(true, ERROR_MESSAGES.EMPTY_CART);
      }

      // Validate stock for all items
      for (const item of cart.items) {
        const hasStock = await this.inventoryService.checkStock(
          item.productId,
          item.quantity
        );
        if (!hasStock) {
          await transaction.rollback();
          return returnError(
            true,
            `${ERROR_MESSAGES.INSUFFICIENT_STOCK_FOR_PRODUCT}: ${item.product.name}`
          );
        }
      }

      // Generate unique order number
      const orderNumber = generateOrderNumber();

      // Create order
      const order = await this.orderRepository.create(
        {
          userId,
          orderNumber,
          status: OrderStatus.PLACED,
          totalAmount,
          shippingAddress,
          phone,
          paymentMethod,
          paymentIntentId,
          paymentStatus: paymentIntentId
            ? PaymentStatus.PAID
            : PaymentStatus.PENDING,
        },
        { transaction }
      );

      // Create order items and decrement inventory
      for (const item of cart.items) {
        // Create order item with price snapshot
        await this.orderItemRepository.create(
          {
            orderId: order.id,
            productId: item.productId,
            productName: item.product.name,
            quantity: item.quantity,
            price: item.price,
            subtotal: item.price * item.quantity,
          },
          { transaction }
        );

        // Decrement inventory
        const decrementResult = await this.inventoryService.decrementStock(
          item.productId,
          item.quantity
        );
        if (decrementResult.error) {
          throw new Error(decrementResult.message);
        }
      }

      // Clear cart
      await this.cartService.clearCart(userId);

      // Commit transaction
      await transaction.commit();

      // Fetch complete order
      const placedOrderResult = await this.getOrderById(userId, order.id);

      return returnSuccess(
        false,
        SUCCESS_MESSAGES.ORDER_PLACED,
        placedOrderResult.data
      );
    } catch (error) {
      // Rollback transaction on error
      await transaction.rollback();
      return returnError(
        true,
        error.message || "An error occurred while placing the order"
      );
    }
  }

  async getUserOrders(
    userId: string,
    filters?: { page?: number; limit?: number }
  ) {
    try {
      const page = filters?.page || 1;
      const limit = filters?.limit || 20;
      const offset = (page - 1) * limit;

      const { rows: orders, count: total } =
        await this.orderRepository.findAndCountAll({
          where: { userId },
          include: [
            {
              model: OrderItem,
              as: "items",
              include: [
                {
                  model: Product,
                  as: "product",
                  include: ["images"],
                },
              ],
            },
          ],
          limit,
          offset,
          order: [["createdAt", "DESC"]],
        });

      return returnSuccess(false, SUCCESS_MESSAGES.ORDERS_FETCHED, {
        orders: orders.map((o) => o.toJSON()),
        pagination: {
          total,
          page,
          limit,
          totalPages: Math.ceil(total / limit),
        },
      });
    } catch (error) {
      return returnError(true, error.message || "Error fetching user orders");
    }
  }

  async getOrderById(userId: string, orderId: string) {
    try {
      const where: any = { id: orderId };
      if (userId !== "admin") {
        where.userId = userId;
      }

      const order = await this.orderRepository.findOne({
        where,
        include: [
          {
            model: OrderItem,
            as: "items",
            include: [
              {
                model: Product,
                as: "product",
                include: ["images"],
              },
            ],
          },
          {
            model: EcommerceUser,
            as: "user",
          },
        ],
      });

      if (!order) {
        return returnError(true, ERROR_MESSAGES.ORDER_NOT_FOUND);
      }

      return returnSuccess(
        false,
        SUCCESS_MESSAGES.ORDER_FETCHED,
        order.toJSON()
      );
    } catch (error) {
      return returnError(true, error.message || "Error fetching order");
    }
  }

  async getAllOrders(filters?: {
    status?: OrderStatus;
    search?: string;
    page?: number;
    limit?: number;
  }) {
    try {
      const page = filters?.page || 1;
      const limit = filters?.limit || 20;
      const offset = (page - 1) * limit;

      const where: any = {};
      if (filters?.status) {
        where.status = filters.status;
      }

      if (filters?.search) {
        where[Op.or] = [
          { orderNumber: { [Op.like]: `%${filters.search}%` } },
          { "$user.name$": { [Op.like]: `%${filters.search}%` } },
          { "$user.email$": { [Op.like]: `%${filters.search}%` } },
        ];
      }

      // Step 1: Fetch Orders with User (N:1 relation, safe for subQuery: false)
      const { rows: orders, count: total } =
        await this.orderRepository.findAndCountAll({
          where,
          include: [
            {
              model: EcommerceUser,
              as: "user",
            },
          ],
          limit,
          offset,
          order: [["createdAt", "DESC"]],
          subQuery: false, // Required for filtering by user fields
        });

      // Step 2: Fetch Items for these orders (1:N relation)
      if (orders.length > 0) {
        const orderIds = orders.map((o) => o.id);
        const items = await this.orderItemRepository.findAll({
          where: { orderId: orderIds },
          include: [
            {
              model: Product,
              as: "product",
              include: ["images"],
            },
          ],
        });

        // Attach items to orders
        orders.forEach((order) => {
          const orderItems = items.filter((i) => i.orderId === order.id);
          order.setDataValue("items", orderItems);
        });
      }

      return returnSuccess(false, SUCCESS_MESSAGES.ORDERS_FETCHED, {
        orders: orders.map((o) => o.toJSON()),
        pagination: {
          total,
          page,
          limit,
          totalPages: Math.ceil(total / limit),
        },
      });
    } catch (error) {
      return returnError(true, error.message || "Error fetching all orders");
    }
  }

  async updateOrderStatus(
    orderId: string,
    updateOrderStatusDto: UpdateOrderStatusDto
  ) {
    try {
      const { status } = updateOrderStatusDto;

      const order = await this.orderRepository.findByPk(orderId);
      if (!order) {
        return returnError(true, ERROR_MESSAGES.ORDER_NOT_FOUND);
      }

      // Update timestamps based on status
      const updateData: any = { status };

      if (status === OrderStatus.SHIPPED) {
        updateData.shippedAt = new Date();
      } else if (status === OrderStatus.DELIVERED) {
        updateData.deliveredAt = new Date();
      } else if (status === OrderStatus.CANCELLED) {
        updateData.cancelledAt = new Date();
      }

      await order.update(updateData);

      return returnSuccess(
        false,
        SUCCESS_MESSAGES.ORDER_UPDATED,
        order.toJSON()
      );
    } catch (error) {
      return returnError(true, error.message || "Error updating order status");
    }
  }

  async cancelOrder(userId: string, orderId: string, reason?: string) {
    const transaction = await this.sequelize.transaction();
    try {
      const order = await this.orderRepository.findOne({
        where: { id: orderId, userId },
        include: [{ model: OrderItem, as: "items" }],
      });

      if (!order) {
        await transaction.rollback();
        return returnError(true, ERROR_MESSAGES.ORDER_NOT_FOUND);
      }

      if (order.status !== OrderStatus.PLACED) {
        await transaction.rollback();
        return returnError(true, ERROR_MESSAGES.CANNOT_CANCEL_ORDER);
      }

      // Update order status
      await order.update(
        {
          status: OrderStatus.CANCELLED,
          cancelledAt: new Date(),
          cancellationReason: reason,
        },
        { transaction }
      );

      // Restore inventory for all items
      for (const item of order.items) {
        await this.inventoryService.incrementStock(
          item.productId,
          item.quantity
        );
      }

      await transaction.commit();

      return returnSuccess(
        false,
        SUCCESS_MESSAGES.ORDER_CANCELLED,
        order.toJSON()
      );
    } catch (error) {
      await transaction.rollback();
      return returnError(
        true,
        error.message || "An error occurred while cancelling the order"
      );
    }
  }
}
