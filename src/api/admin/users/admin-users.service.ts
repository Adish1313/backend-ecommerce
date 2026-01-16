import { Injectable, Inject } from "@nestjs/common";
import { EcommerceUser } from "../../../common/entities/ecommerce-user.entity";
import { Op } from "sequelize";
import {
  returnSuccess,
  returnError,
} from "../../../common/util/response.handler";

import {
  ERROR_MESSAGES,
  SUCCESS_MESSAGES,
} from "../../../constants/ecommerce.constants";

@Injectable()
export class AdminUsersService {
  constructor(
    @Inject("ECOMMERCE_USER_REPOSITORY")
    private readonly userRepository: typeof EcommerceUser
  ) {}

  async getAllUsers(filters?: {
    role?: string;
    isActive?: boolean;
    search?: string;
    page?: number;
    limit?: number;
  }) {
    try {
      const page = filters?.page || 1;
      const limit = filters?.limit || 20;
      const offset = (page - 1) * limit;

      const where: any = { role: "USER" };

      if (filters?.isActive !== undefined) {
        where.isActive = String(filters.isActive) === "true";
      }

      if (filters?.search) {
        where[Op.or] = [
          { name: { [Op.like]: `%${filters.search}%` } },
          { email: { [Op.like]: `%${filters.search}%` } },
        ];
      }

      const { rows: users, count: total } =
        await this.userRepository.findAndCountAll({
          where,
          attributes: { exclude: ["password"] },
          limit,
          offset,
          order: [["createdAt", "DESC"]],
        });

      return returnSuccess(false, SUCCESS_MESSAGES.USERS_FETCHED, {
        users: users.map((u) => u.toJSON()),
        pagination: {
          total,
          page,
          limit,
          totalPages: Math.ceil(total / limit),
        },
      });
    } catch (error) {
      return returnError(true, error.message || "Error fetching users");
    }
  }

  async getUserById(id: string) {
    try {
      const user = await this.userRepository.findByPk(id, {
        attributes: { exclude: ["password"] },
      });

      if (!user) {
        return returnError(true, ERROR_MESSAGES.USER_NOT_FOUND);
      }

      return returnSuccess(false, SUCCESS_MESSAGES.USER_FETCHED, user.toJSON());
    } catch (error) {
      return returnError(true, error.message || "Error fetching user");
    }
  }

  async blockUser(id: string) {
    try {
      const user = await this.userRepository.findByPk(id);

      if (!user) {
        return returnError(true, ERROR_MESSAGES.USER_NOT_FOUND);
      }

      await user.update({ isActive: false });

      return returnSuccess(false, SUCCESS_MESSAGES.USER_BLOCKED, user.toJSON());
    } catch (error) {
      return returnError(true, error.message || "Error blocking user");
    }
  }

  async unblockUser(id: string) {
    try {
      const user = await this.userRepository.findByPk(id);

      if (!user) {
        return returnError(true, ERROR_MESSAGES.USER_NOT_FOUND);
      }

      await user.update({ isActive: true });

      return returnSuccess(
        false,
        SUCCESS_MESSAGES.USER_UNBLOCKED,
        user.toJSON()
      );
    } catch (error) {
      return returnError(true, error.message || "Error unblocking user");
    }
  }

  async getUserStats() {
    try {
      const totalUsers = await this.userRepository.count();
      const activeUsers = await this.userRepository.count({
        where: { isActive: true },
      });
      const adminUsers = await this.userRepository.count({
        where: { role: "ADMIN" },
      });
      const regularUsers = await this.userRepository.count({
        where: { role: "USER" },
      });

      return returnSuccess(false, SUCCESS_MESSAGES.STATS_FETCHED, {
        total: totalUsers,
        active: activeUsers,
        inactive: totalUsers - activeUsers,
        admins: adminUsers,
        users: regularUsers,
      });
    } catch (error) {
      return returnError(true, error.message || "Error fetching user stats");
    }
  }
}
