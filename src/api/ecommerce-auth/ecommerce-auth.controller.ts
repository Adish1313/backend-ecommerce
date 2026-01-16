import { Controller, Post, Body, UseGuards, Res, Get } from "@nestjs/common";
import { EcommerceAuthService } from "./ecommerce-auth.service";
import { RegisterDto } from "./dto/register.dto";
import { LoginDto } from "./dto/login.dto";
import { ChangePasswordDto } from "./dto/change-password.dto";
import { VerifyOtpDto } from "./dto/verify-otp.dto";
import { SendOtpDto } from "./dto/send-otp.dto";
import { UpdateProfileDto } from "./dto/update-profile.dto";
import { AuthGuard } from "@nestjs/passport";
import { CurrentUser } from "../../common/jwt/decorators/current-user.decorator";
import { Response } from "express";
import {
  ERROR_MESSAGES,
  SUCCESS_MESSAGES,
} from "../../constants/ecommerce.constants";
import {
  successResponse,
  failResponse,
} from "../../common/util/response.handler";

@Controller("auth")
export class EcommerceAuthController {
  constructor(private readonly authService: EcommerceAuthService) {}

  @Post("register")
  async register(@Body() registerDto: RegisterDto, @Res() res: Response) {
    try {
      const result = await this.authService.register(registerDto);
      if (result.error) {
        return failResponse(true, result.message, res, result.status);
      }
      return successResponse(result.message, result.data, res, result.status);
    } catch (error) {
      return failResponse(true, error.message, res, 500);
    }
  }

  @Post("login")
  async login(@Body() loginDto: LoginDto, @Res() res: Response) {
    try {
      const result = await this.authService.login(loginDto);
      if (result.error) {
        return failResponse(true, result.message, res, result.status);
      }
      return successResponse(result.message, result.data, res, result.status);
    } catch (error) {
      return failResponse(true, error.message, res, 500);
    }
  }

  @Post("verify-otp")
  async verifyOtp(@Body() verifyOtpDto: VerifyOtpDto, @Res() res: Response) {
    try {
      const result = await this.authService.verifyOtp(verifyOtpDto);
      if (result.error) {
        return failResponse(true, result.message, res, result.status);
      }
      return successResponse(result.message, result.data, res, result.status);
    } catch (error) {
      return failResponse(true, error.message, res, 500);
    }
  }

  @Post("send-otp")
  async sendOtp(@Body() sendOtpDto: SendOtpDto, @Res() res: Response) {
    try {
      const result = await this.authService.sendOtp(sendOtpDto);
      if (result.error) {
        return failResponse(true, result.message, res, result.status);
      }
      return successResponse(result.message, result.data, res, result.status);
    } catch (error) {
      return failResponse(true, error.message, res, 500);
    }
  }

  @Post("resend-otp")
  async resendOtp(@Body() sendOtpDto: SendOtpDto, @Res() res: Response) {
    try {
      const result = await this.authService.resendOtp(sendOtpDto);
      if (result.error) {
        return failResponse(true, result.message, res, result.status);
      }
      return successResponse(result.message, result.data, res, result.status);
    } catch (error) {
      return failResponse(true, error.message, res, 500);
    }
  }

  @Post("change-password")
  @UseGuards(AuthGuard("jwt"))
  async changePassword(
    @CurrentUser() user: any,
    @Body() changePasswordDto: ChangePasswordDto,
    @Res() res: Response
  ) {
    try {
      const result = await this.authService.changePassword(
        user.id,
        changePasswordDto
      );
      if (result.error) {
        return failResponse(true, result.message, res, result.status);
      }
      return successResponse(result.message, result.data, res, result.status);
    } catch (error) {
      return failResponse(true, error.message, res, 500);
    }
  }

  @Post("logout")
  @UseGuards(AuthGuard("jwt"))
  async logout(@Res() res: Response) {
    try {
      return successResponse(SUCCESS_MESSAGES.LOGOUT_SUCCESS, null, res);
    } catch (error) {
      return failResponse(true, error.message, res, 500);
    }
  }

  @Get("profile")
  @UseGuards(AuthGuard("jwt"))
  async getProfile(@CurrentUser() user: any, @Res() res: Response) {
    try {
      const result = await this.authService.getProfile(user.id);
      if (result.error) {
        return failResponse(true, result.message, res, result.status);
      }
      return successResponse(result.message, result.data, res, result.status);
    } catch (error) {
      return failResponse(true, error.message, res, 500);
    }
  }

  @Post("profile")
  @UseGuards(AuthGuard("jwt"))
  async updateProfile(
    @CurrentUser() user: any,
    @Body() updateProfileDto: UpdateProfileDto,
    @Res() res: Response
  ) {
    try {
      const result = await this.authService.updateProfile(
        user.id,
        updateProfileDto
      );
      if (result.error) {
        return failResponse(true, result.message, res, result.status);
      }
      return successResponse(result.message, result.data, res, result.status);
    } catch (error) {
      return failResponse(true, error.message, res, 500);
    }
  }
}
