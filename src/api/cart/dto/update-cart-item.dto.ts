import { IsNotEmpty, IsNumber, Min } from "class-validator";
import { CONSTANTS } from "../../../constants/ecommerce.constants";

export class UpdateCartItemDto {
  @IsNotEmpty({ message: "Quantity is required" })
  @IsNumber({}, { message: "Quantity must be a number" })
  @Min(CONSTANTS.MIN_QUANTITY, {
    message: `Quantity must be at least ${CONSTANTS.MIN_QUANTITY}`,
  })
  quantity: number;
}
