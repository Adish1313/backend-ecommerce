import {
  IsEmail,
  IsNotEmpty,
  IsString,
  IsOptional,
  Matches,
  IsIn,
} from 'class-validator';
import { EMAIL_REGEX } from '../../../common/util/utility';
import { otpModuleEnumsForVerify } from '../../../constants/enums';

export class SignupDto {
  @IsNotEmpty()
  @IsString()
  name: string;

  @IsNotEmpty()
  @IsEmail()
  @Matches(EMAIL_REGEX, { message: 'Invalid email format' })
  email: string;

  @IsNotEmpty()
  @IsString()
  password: string;

  @IsOptional()
  @IsString()
  mobileNumber: string;
}

export class LoginDto {
  @IsNotEmpty()
  @IsEmail()
  @Matches(EMAIL_REGEX, { message: 'Invalid email format' })
  email: string;

  @IsNotEmpty()
  @IsString()
  password: string;
}

export class OtpDto {
  @IsNotEmpty()
  @IsEmail()
  @Matches(EMAIL_REGEX, { message: 'Invalid email format' })
  readonly email: string;

  @IsNotEmpty()
  @IsString()
  @IsIn(otpModuleEnumsForVerify, { message: 'This type is not allowed.' })
  readonly type: string;

  @IsNotEmpty()
  @IsString()
  @Matches(/^\d{6}$/, {
    message: 'Invalid otp.',
  })
  readonly otp: string;
}

export class SendOtpDto {
  @IsNotEmpty()
  @IsEmail()
  @Matches(EMAIL_REGEX, { message: 'Invalid email format' })
  readonly email: string;

  @IsNotEmpty()
  @IsString()
  readonly type: string;
}
