import { Injectable, Inject } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { EcommerceUser } from "../../../common/entities/ecommerce-user.entity";
import { AdminLoginDto } from "./dto/admin-login.dto";
import { AdminChangePasswordDto } from "./dto/admin-change-password.dto";
import {
  ERROR_MESSAGES,
  SUCCESS_MESSAGES,
  UserRole,
} from "../../../constants/ecommerce.constants";
import {
  returnSuccess,
  returnError,
} from "../../../common/util/response.handler";

@Injectable()
export class AdminAuthService {
  constructor(
    @Inject("ECOMMERCE_USER_REPOSITORY")
    private readonly userRepository: typeof EcommerceUser,
    private readonly jwtService: JwtService
  ) {}

  async login(adminLoginDto: AdminLoginDto) {
    try {
      const { email, password } = adminLoginDto;

      // Find user by email
      const user = await this.userRepository.findOne({
        where: { email },
      });

      if (!user) {
        return returnError(true, ERROR_MESSAGES.INVALID_CREDENTIALS);
      }

      // Check if user is admin
      if (user.role !== UserRole.ADMIN) {
        return returnError(true, ERROR_MESSAGES.ADMIN_ACCESS_REQUIRED);
      }

      // Validate password
      const isPasswordValid = await user.validatePassword(password);
      if (!isPasswordValid) {
        return returnError(true, ERROR_MESSAGES.INVALID_CREDENTIALS);
      }

      // Check if user is active
      if (!user.isActive) {
        return returnError(true, ERROR_MESSAGES.ACCOUNT_INACTIVE);
      }

      // Generate JWT token
      const token = this.generateToken(user);

      return returnSuccess(false, SUCCESS_MESSAGES.LOGIN_SUCCESS, {
        user: user.toJSON(),
        token,
      });
    } catch (error) {
      return returnError(true, error.message || "Error during admin login");
    }
  }

  async changePassword(
    adminId: string,
    changePasswordDto: AdminChangePasswordDto
  ) {
    try {
      const { currentPassword, newPassword } = changePasswordDto;

      // Find admin
      const admin = await this.userRepository.findByPk(adminId);
      if (!admin) {
        return returnError(true, ERROR_MESSAGES.USER_NOT_FOUND);
      }

      // Verify admin role
      if (admin.role !== UserRole.ADMIN) {
        return returnError(true, ERROR_MESSAGES.ADMIN_ACCESS_REQUIRED);
      }

      // Validate current password
      const isPasswordValid = await admin.validatePassword(currentPassword);
      if (!isPasswordValid) {
        return returnError(true, ERROR_MESSAGES.INCORRECT_CURRENT_PASSWORD);
      }

      // Update password (will be hashed by entity hook)
      admin.password = newPassword;
      await admin.save();

      return returnSuccess(false, SUCCESS_MESSAGES.PASSWORD_CHANGED, null);
    } catch (error) {
      return returnError(
        true,
        error.message || "Error changing admin password"
      );
    }
  }

  async getProfile(adminId: string) {
    try {
      const admin = await this.userRepository.findByPk(adminId);

      if (!admin) {
        return returnError(true, ERROR_MESSAGES.USER_NOT_FOUND);
      }

      if (admin.role !== UserRole.ADMIN) {
        return returnError(true, ERROR_MESSAGES.ADMIN_ACCESS_REQUIRED);
      }

      return returnSuccess(
        false,
        SUCCESS_MESSAGES.USER_FETCHED,
        admin.toJSON()
      );
    } catch (error) {
      return returnError(true, error.message || "Error fetching admin profile");
    }
  }

  private generateToken(user: EcommerceUser): string {
    const payload = {
      sub: user.id,
      email: user.email,
      role: user.role,
    };

    return this.jwtService.sign(payload);
  }
}
