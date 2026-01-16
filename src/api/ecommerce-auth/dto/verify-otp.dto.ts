import { IsEmail, IsNotEmpty, IsString, IsIn, Matches } from "class-validator";
import { otpModuleEnumsForVerify } from "../../../constants/enums";

export class VerifyOtpDto {
  @IsNotEmpty()
  @IsEmail()
  email: string;

  @IsNotEmpty()
  @IsString()
  @IsIn(otpModuleEnumsForVerify, { message: "This type is not allowed." })
  type: string;

  @IsNotEmpty()
  @IsString()
  @Matches(/^\d{6}$/, {
    message: "Invalid OTP format. Must be 6 digits.",
  })
  otp: string;
}
