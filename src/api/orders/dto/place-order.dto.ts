import { IsNotEmpty, IsOptional, IsString } from "class-validator";

export class PlaceOrderDto {
  @IsNotEmpty({ message: "Shipping address is required" })
  @IsString()
  shippingAddress: string;

  @IsOptional()
  @IsString()
  phone?: string;

  @IsNotEmpty({ message: "Payment method is required" })
  @IsString()
  paymentMethod: string;

  @IsOptional()
  @IsString()
  paymentIntentId?: string;
}
