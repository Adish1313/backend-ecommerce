import { IsNotEmpty, IsString, MinLength } from "class-validator";
import { CONSTANTS } from "../../../../constants/ecommerce.constants";

export class AdminChangePasswordDto {
  @IsNotEmpty({ message: "Current password is required" })
  @IsString()
  currentPassword: string;

  @IsNotEmpty({ message: "New password is required" })
  @IsString()
  @MinLength(CONSTANTS.MIN_PASSWORD_LENGTH, {
    message: `Password must be at least ${CONSTANTS.MIN_PASSWORD_LENGTH} characters`,
  })
  newPassword: string;
}
