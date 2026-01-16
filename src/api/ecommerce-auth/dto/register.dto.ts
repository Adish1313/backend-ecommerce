import { IsEmail, IsNotEmpty, IsString, MinLength } from "class-validator";
import { CONSTANTS } from "../../../constants/ecommerce.constants";

export class RegisterDto {
  @IsNotEmpty({ message: "Name is required" })
  @IsString()
  name: string;

  @IsNotEmpty({ message: "Email is required" })
  @IsEmail({}, { message: "Invalid email format" })
  email: string;

  @IsNotEmpty({ message: "Password is required" })
  @IsString()
  @MinLength(CONSTANTS.MIN_PASSWORD_LENGTH, {
    message: `Password must be at least ${CONSTANTS.MIN_PASSWORD_LENGTH} characters`,
  })
  password: string;

  @IsString()
  phone?: string;

  @IsString()
  address?: string;
}
