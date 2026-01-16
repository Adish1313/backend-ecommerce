import { Controller, Post, Get, Body, UseGuards, Res } from "@nestjs/common";
import { AdminAuthService } from "./admin-auth.service";
import { AdminLoginDto } from "./dto/admin-login.dto";
import { AdminChangePasswordDto } from "./dto/admin-change-password.dto";
import { AuthGuard } from "@nestjs/passport";
import { AdminGuard } from "../../../common/jwt/Guards/admin.guard";
import { CurrentUser } from "../../../common/jwt/decorators/current-user.decorator";
import { Response } from "express";
import {
  successResponse,
  failResponse,
} from "../../../common/util/response.handler";

import { SUCCESS_MESSAGES } from "../../../constants/ecommerce.constants";

@Controller("admin/auth")
export class AdminAuthController {
  constructor(private readonly adminAuthService: AdminAuthService) {}

  @Post("login")
  async login(@Body() adminLoginDto: AdminLoginDto, @Res() res: Response) {
    try {
      const result = await this.adminAuthService.login(adminLoginDto);
      if (result.error) {
        return failResponse(true, result.message, res, result.status);
      }
      return successResponse(result.message, result.data, res, result.status);
    } catch (error) {
      return failResponse(true, error.message, res, 500);
    }
  }

  @Get("profile")
  @UseGuards(AuthGuard("jwt"), AdminGuard)
  async getProfile(@CurrentUser() user: any, @Res() res: Response) {
    try {
      const result = await this.adminAuthService.getProfile(user.id);
      if (result.error) {
        return failResponse(true, result.message, res, result.status);
      }
      return successResponse(result.message, result.data, res, result.status);
    } catch (error) {
      return failResponse(true, error.message, res, 500);
    }
  }

  @Post("change-password")
  @UseGuards(AuthGuard("jwt"), AdminGuard)
  async changePassword(
    @CurrentUser() user: any,
    @Body() changePasswordDto: AdminChangePasswordDto,
    @Res() res: Response
  ) {
    try {
      const result = await this.adminAuthService.changePassword(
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
  @UseGuards(AuthGuard("jwt"), AdminGuard)
  async logout(@Res() res: Response) {
    try {
      // JWT logout is handled client-side by removing the token
      return successResponse(SUCCESS_MESSAGES.LOGOUT_SUCCESS, null, res);
    } catch (error) {
      return failResponse(true, error.message, res, 500);
    }
  }
}
