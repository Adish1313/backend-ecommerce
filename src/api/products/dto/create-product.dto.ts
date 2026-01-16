import {
  IsNotEmpty,
  IsString,
  IsNumber,
  IsOptional,
  IsEnum,
  Min,
} from "class-validator";
import { ProductStatus } from "../../../constants/ecommerce.constants";

export class CreateProductDto {
  @IsNotEmpty({ message: "Product name is required" })
  @IsString()
  name: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsNotEmpty({ message: "Price is required" })
  @IsNumber({}, { message: "Price must be a number" })
  @Min(0, { message: "Price cannot be negative" })
  price: number;

  @IsOptional()
  @IsString()
  category?: string;

  @IsOptional()
  @IsString()
  brand?: string;

  @IsOptional()
  @IsEnum(ProductStatus)
  status?: ProductStatus;

  @IsOptional()
  @IsNumber({}, { message: "Initial stock must be a number" })
  @Min(0, { message: "Stock cannot be negative" })
  initialStock?: number;
}
