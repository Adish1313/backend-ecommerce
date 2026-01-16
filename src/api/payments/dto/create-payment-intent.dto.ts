import { IsNotEmpty, IsNumber, Min } from "class-validator";

export class CreatePaymentIntentDto {
  @IsNotEmpty()
  @IsNumber()
  @Min(1)
  amount: number;
}
