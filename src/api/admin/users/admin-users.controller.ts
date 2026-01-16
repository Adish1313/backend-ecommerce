import {
  Controller,
  Get,
  Patch,
  Param,
  Query,
  UseGuards,
  Res,
} from "@nestjs/common";
import { AdminUsersService } from "./admin-users.service";
import { AuthGuard } from "@nestjs/passport";
import { AdminGuard } from "../../../common/jwt/Guards/admin.guard";
import { Response } from "express";
import {
  successResponse,
  failResponse,
} from "../../../common/util/response.handler";

@Controller("admin/users")
@UseGuards(AuthGuard("jwt"), AdminGuard)
export class AdminUsersController {
  constructor(private readonly adminUsersService: AdminUsersService) {}

  @Get()
  async getAllUsers(
    @Res() res: Response,
    @Query("role") role?: string,
    @Query("isActive") isActive?: boolean,
    @Query("search") search?: string,
    @Query("page") page?: number,
    @Query("limit") limit?: number
  ) {
    try {
      const result = await this.adminUsersService.getAllUsers({
        role,
        isActive,
        search,
        page,
        limit,
      });
      if (result.error) {
        return failResponse(true, result.message, res, result.status);
      }
      return successResponse(result.message, result.data, res, result.status);
    } catch (error) {
      return failResponse(true, error.message, res, 500);
    }
  }

  @Get("stats")
  async getUserStats(@Res() res: Response) {
    try {
      const result = await this.adminUsersService.getUserStats();
      if (result.error) {
        return failResponse(true, result.message, res, result.status);
      }
      return successResponse(result.message, result.data, res, result.status);
    } catch (error) {
      return failResponse(true, error.message, res, 500);
    }
  }

  @Get(":id")
  async getUserById(@Param("id") id: string, @Res() res: Response) {
    try {
      const result = await this.adminUsersService.getUserById(id);
      if (result.error) {
        return failResponse(true, result.message, res, result.status);
      }
      return successResponse(result.message, result.data, res, result.status);
    } catch (error) {
      return failResponse(true, error.message, res, 500);
    }
  }

  @Patch(":id/block")
  async blockUser(@Param("id") id: string, @Res() res: Response) {
    try {
      const result = await this.adminUsersService.blockUser(id);
      if (result.error) {
        return failResponse(true, result.message, res, result.status);
      }
      return successResponse(result.message, result.data, res, result.status);
    } catch (error) {
      return failResponse(true, error.message, res, 500);
    }
  }

  @Patch(":id/unblock")
  async unblockUser(@Param("id") id: string, @Res() res: Response) {
    try {
      const result = await this.adminUsersService.unblockUser(id);
      if (result.error) {
        return failResponse(true, result.message, res, result.status);
      }
      return successResponse(result.message, result.data, res, result.status);
    } catch (error) {
      return failResponse(true, error.message, res, 500);
    }
  }
}
