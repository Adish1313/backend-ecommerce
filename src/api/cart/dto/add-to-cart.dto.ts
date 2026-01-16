import { IsNotEmpty, IsNumber, IsUUID, Min } from "class-validator";
import { CONSTANTS } from "../../../constants/ecommerce.constants";

export class AddToCartDto {
  @IsNotEmpty({ message: "Product ID is required" })
  @IsUUID("4", { message: "Invalid product ID" })
  productId: string;

  @IsNotEmpty({ message: "Quantity is required" })
  @IsNumber({}, { message: "Quantity must be a number" })
  @Min(CONSTANTS.MIN_QUANTITY, {
    message: `Quantity must be at least ${CONSTANTS.MIN_QUANTITY}`,
  })
  quantity: number;
}
