import { IsNotEmpty, IsNumber, Min } from "class-validator";

export class UpdateStockDto {
  @IsNotEmpty({ message: "Quantity is required" })
  @IsNumber({}, { message: "Quantity must be a number" })
  @Min(0, { message: "Quantity cannot be negative" })
  quantity: number;
}
