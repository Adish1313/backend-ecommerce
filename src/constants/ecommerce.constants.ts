// E-commerce specific constants and enums

// User Roles
export enum UserRole {
  ADMIN = "ADMIN",
  USER = "USER",
}

// Order Status
export enum OrderStatus {
  PLACED = "PLACED",
  SHIPPED = "SHIPPED",
  DELIVERED = "DELIVERED",
  CANCELLED = "CANCELLED",
}

// Payment Status
export enum PaymentStatus {
  PENDING = "PENDING",
  PAID = "PAID",
  FAILED = "FAILED",
  REFUNDED = "REFUNDED",
}

// Product Status
export enum ProductStatus {
  ACTIVE = "ACTIVE",
  INACTIVE = "INACTIVE",
  OUT_OF_STOCK = "OUT_OF_STOCK",
}

// Constants
export const CONSTANTS = {
  ROLES: {
    ADMIN: "ADMIN",
    USER: "USER",
  },
  ORDER_STATUS: {
    PLACED: "PLACED",
    SHIPPED: "SHIPPED",
    DELIVERED: "DELIVERED",
    CANCELLED: "CANCELLED",
  },
  PRODUCT_STATUS: {
    ACTIVE: "ACTIVE",
    INACTIVE: "INACTIVE",
    OUT_OF_STOCK: "OUT_OF_STOCK",
  },
  MIN_PASSWORD_LENGTH: 8,
  MIN_QUANTITY: 1,
  DEFAULT_PAGE_SIZE: 20,
  MAX_PAGE_SIZE: 100,
};

// Error Messages
export const ERROR_MESSAGES = {
  // Auth
  INVALID_CREDENTIALS: "Invalid email or password",
  UNAUTHORIZED: "Unauthorized access",
  FORBIDDEN: "Forbidden - Insufficient permissions",
  USER_ALREADY_EXISTS: "User with this email already exists",
  USER_NOT_FOUND: "User not found",
  INVALID_TOKEN: "Invalid or expired token",

  // Products
  PRODUCT_NOT_FOUND: "Product not found",
  PRODUCT_OUT_OF_STOCK: "Product is out of stock",
  INSUFFICIENT_STOCK: "Insufficient stock available",
  INSUFFICIENT_STOCK_FOR_PRODUCT: "Insufficient stock for product",
  INVALID_PRODUCT_DATA: "Invalid product data",
  IMAGE_NOT_FOUND: "Product image not found",

  // Cart
  CART_NOT_FOUND: "Cart not found",
  CART_ITEM_NOT_FOUND: "Cart item not found",
  EMPTY_CART: "Cart is empty",
  INVALID_QUANTITY: "Quantity must be at least 1",

  // Orders
  ORDER_NOT_FOUND: "Order not found",
  INVALID_ORDER_STATUS: "Invalid order status",
  CANNOT_CANCEL_ORDER: "Cannot cancel order in current status",

  // Inventory
  INVENTORY_NOT_FOUND: "Inventory not found",
  NEGATIVE_STOCK: "Stock quantity cannot be negative",

  // Admin/User Management
  ACCOUNT_INACTIVE: "Account is inactive",
  INCORRECT_CURRENT_PASSWORD: "Current password is incorrect",
  ADMIN_ACCESS_REQUIRED: "Admin access required",

  // Validation
  INVALID_EMAIL: "Invalid email format",
  PASSWORD_TOO_SHORT: `Password must be at least ${CONSTANTS.MIN_PASSWORD_LENGTH} characters`,
  REQUIRED_FIELD: "This field is required",
};

// Success Messages
export const SUCCESS_MESSAGES = {
  // Auth
  REGISTRATION_SUCCESS: "User registered successfully",
  LOGIN_SUCCESS: "Login successful",
  LOGOUT_SUCCESS: "Logout successful. Please remove the token from client.",
  PASSWORD_CHANGED: "Password changed successfully",
  PROFILE_UPDATED: "Profile updated successfully",

  // Products
  PRODUCT_CREATED: "Product created successfully",
  PRODUCT_UPDATED: "Product updated successfully",
  PRODUCT_DELETED: "Product deleted successfully",
  PRODUCT_FETCHED: "Product fetched successfully",
  PRODUCTS_FETCHED: "Products fetched successfully",
  IMAGE_ADDED: "Image added successfully",
  IMAGE_REMOVED: "Image removed successfully",
  BULK_PRODUCTS_UPDATED: "Products updated successfully",

  // Cart
  ITEM_ADDED_TO_CART: "Item added to cart successfully",
  CART_UPDATED: "Cart updated successfully",
  ITEM_REMOVED_FROM_CART: "Item removed from cart successfully",
  CART_FETCHED: "Cart fetched successfully",
  CART_CLEARED: "Cart cleared successfully",

  // Orders
  ORDER_PLACED: "Order placed successfully",
  ORDER_UPDATED: "Order status updated successfully",
  ORDER_CANCELLED: "Order cancelled successfully",
  ORDER_FETCHED: "Order fetched successfully",
  ORDERS_FETCHED: "Orders fetched successfully",

  // Inventory
  STOCK_UPDATED: "Stock updated successfully",
  INVENTORY_FETCHED: "Inventory fetched successfully",

  // Admin
  USER_BLOCKED: "User blocked successfully",
  USER_UNBLOCKED: "User unblocked successfully",
  USER_FETCHED: "User fetched successfully",
  USERS_FETCHED: "Users fetched successfully",
  STATS_FETCHED: "Stats fetched successfully",
  RECENT_ORDERS_FETCHED: "Recent orders fetched successfully",
  SALES_STATS_FETCHED: "Sales stats fetched successfully",
  TOP_PRODUCTS_FETCHED: "Top selling products fetched successfully",
  LOW_STOCK_FETCHED: "Low stock products fetched successfully",
};

// Repository Constants
export const ECOMMERCE_USER_REPOSITORY = "ECOMMERCE_USER_REPOSITORY";
export const ECOMMERCE_OTP_REPOSITORY = "ECOMMERCE_OTP_REPOSITORY";
export const OTP_REPOSITORY = "OTP_REPOSITORY";
export const OTP_MODULE_REPOSITORY = "OTP_MODULE_REPOSITORY";
export const PRODUCT_REPOSITORY = "PRODUCT_REPOSITORY";
export const PRODUCT_IMAGE_REPOSITORY = "PRODUCT_IMAGE_REPOSITORY";
export const INVENTORY_REPOSITORY = "INVENTORY_REPOSITORY";
export const CART_REPOSITORY = "CART_REPOSITORY";
export const CART_ITEM_REPOSITORY = "CART_ITEM_REPOSITORY";
export const ORDER_REPOSITORY = "ORDER_REPOSITORY";
export const ORDER_ITEM_REPOSITORY = "ORDER_ITEM_REPOSITORY";
