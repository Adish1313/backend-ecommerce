import { Injectable, Inject } from "@nestjs/common";
import { Cart } from "../../common/entities/cart.entity";
import { CartItem } from "../../common/entities/cart-item.entity";
import { Product } from "../../common/entities/product.entity";
import { AddToCartDto } from "./dto/add-to-cart.dto";
import { UpdateCartItemDto } from "./dto/update-cart-item.dto";
import {
  ERROR_MESSAGES,
  SUCCESS_MESSAGES,
} from "../../constants/ecommerce.constants";
import { InventoryService } from "../inventory/inventory.service";
import { returnSuccess, returnError } from "../../common/util/response.handler";

@Injectable()
export class CartService {
  constructor(
    @Inject("CART_REPOSITORY")
    private readonly cartRepository: typeof Cart,
    @Inject("CART_ITEM_REPOSITORY")
    private readonly cartItemRepository: typeof CartItem,
    @Inject("PRODUCT_REPOSITORY")
    private readonly productRepository: typeof Product,
    private readonly inventoryService: InventoryService
  ) {}

  async getOrCreateCart(userId: string): Promise<Cart> {
    try {
      let cart = await this.cartRepository.findOne({
        where: { userId },
        include: [
          {
            model: CartItem,
            as: "items",
            include: [
              {
                model: Product,
                as: "product",
                include: ["images", "inventory"],
              },
            ],
          },
        ],
      });

      if (!cart) {
        cart = await this.cartRepository.create({ userId });
        // Reload with includes
        cart = await this.cartRepository.findOne({
          where: { userId },
          include: [
            {
              model: CartItem,
              as: "items",
              include: [
                {
                  model: Product,
                  as: "product",
                  include: ["images", "inventory"],
                },
              ],
            },
          ],
        });
      }

      return cart;
    } catch (error) {
      throw error;
    }
  }

  async getCart(userId: string) {
    try {
      const cart = await this.getOrCreateCart(userId);

      return returnSuccess(false, SUCCESS_MESSAGES.CART_FETCHED, {
        cart: cart.toJSON(),
        totalItems: cart.totalItems,
        totalAmount: cart.totalAmount,
      });
    } catch (error) {
      return returnError(true, error.message || "Error fetching cart");
    }
  }

  async addItem(userId: string, addToCartDto: AddToCartDto) {
    try {
      const { productId, quantity } = addToCartDto;

      // Validate product exists
      const product = await this.productRepository.findByPk(productId);
      if (!product) {
        return returnError(true, ERROR_MESSAGES.PRODUCT_NOT_FOUND);
      }

      // Check stock availability
      const hasStock = await this.inventoryService.checkStock(
        productId,
        quantity
      );
      if (!hasStock) {
        return returnError(true, ERROR_MESSAGES.INSUFFICIENT_STOCK);
      }

      // Get or create cart
      const cart = await this.getOrCreateCart(userId);

      // Check if item already exists in cart
      let cartItem = await this.cartItemRepository.findOne({
        where: { cartId: cart.id, productId },
      });

      if (cartItem) {
        // Update quantity
        const newQuantity = cartItem.quantity + quantity;

        // Check stock for new quantity
        const hasStockForNew = await this.inventoryService.checkStock(
          productId,
          newQuantity
        );
        if (!hasStockForNew) {
          return returnError(true, ERROR_MESSAGES.INSUFFICIENT_STOCK);
        }

        await cartItem.update({ quantity: newQuantity });
      } else {
        // Create new cart item
        cartItem = await this.cartItemRepository.create({
          cartId: cart.id,
          productId,
          quantity,
          price: product.price,
        });
      }

      // Reload cart with items
      const updatedCartResult = await this.getCart(userId);

      return returnSuccess(
        false,
        SUCCESS_MESSAGES.ITEM_ADDED_TO_CART,
        updatedCartResult.data
      );
    } catch (error) {
      return returnError(true, error.message || "Error adding item to cart");
    }
  }

  async updateItem(
    userId: string,
    cartItemId: string,
    updateCartItemDto: UpdateCartItemDto
  ) {
    try {
      const { quantity } = updateCartItemDto;

      // Get cart
      const cart = await this.getOrCreateCart(userId);

      // Find cart item
      const cartItem = await this.cartItemRepository.findOne({
        where: { id: cartItemId, cartId: cart.id },
      });

      if (!cartItem) {
        return returnError(true, ERROR_MESSAGES.CART_ITEM_NOT_FOUND);
      }

      // Check stock availability
      const hasStock = await this.inventoryService.checkStock(
        cartItem.productId,
        quantity
      );
      if (!hasStock) {
        return returnError(true, ERROR_MESSAGES.INSUFFICIENT_STOCK);
      }

      await cartItem.update({ quantity });

      const updatedCartResult = await this.getCart(userId);

      return returnSuccess(
        false,
        SUCCESS_MESSAGES.CART_UPDATED,
        updatedCartResult.data
      );
    } catch (error) {
      return returnError(true, error.message || "Error updating cart item");
    }
  }

  async removeItem(userId: string, cartItemId: string) {
    try {
      const cart = await this.getOrCreateCart(userId);

      const cartItem = await this.cartItemRepository.findOne({
        where: { id: cartItemId, cartId: cart.id },
      });

      if (!cartItem) {
        return returnError(true, ERROR_MESSAGES.CART_ITEM_NOT_FOUND);
      }

      await cartItem.destroy();

      const updatedCartResult = await this.getCart(userId);

      return returnSuccess(
        false,
        SUCCESS_MESSAGES.ITEM_REMOVED_FROM_CART,
        updatedCartResult.data
      );
    } catch (error) {
      return returnError(
        true,
        error.message || "Error removing item from cart"
      );
    }
  }

  async clearCart(userId: string) {
    try {
      const cart = await this.getOrCreateCart(userId);

      await this.cartItemRepository.destroy({
        where: { cartId: cart.id },
      });

      const updatedCartResult = await this.getCart(userId);

      return returnSuccess(
        false,
        SUCCESS_MESSAGES.CART_CLEARED,
        updatedCartResult.data
      );
    } catch (error) {
      return returnError(true, error.message || "Error clearing cart");
    }
  }
}
