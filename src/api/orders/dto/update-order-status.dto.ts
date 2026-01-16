import { IsEnum, IsNotEmpty } from "class-validator";
import { OrderStatus } from "../../../constants/ecommerce.constants";

export class UpdateOrderStatusDto {
  @IsNotEmpty({ message: "Order status is required" })
  @IsEnum(OrderStatus, { message: "Invalid order status" })
  status: OrderStatus;
}
