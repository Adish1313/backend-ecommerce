import { Injectable, Inject } from "@nestjs/common";
import { EcommerceUser } from "../../common/entities/ecommerce-user.entity";
import { EcommerceOtp } from "../../common/entities/ecommerce-otp.entity";
import { OtpModule } from "../../common/entities/otp-module.entity";
import { JwtService } from "@nestjs/jwt";
import {
  ECOMMERCE_USER_REPOSITORY,
  ECOMMERCE_OTP_REPOSITORY,
  OTP_MODULE_REPOSITORY,
} from "../../constants/ecommerce.constants";
import { RegisterDto } from "./dto/register.dto";
import { LoginDto } from "./dto/login.dto";
import { VerifyOtpDto } from "./dto/verify-otp.dto";
import { SendOtpDto } from "./dto/send-otp.dto";
import { ChangePasswordDto } from "./dto/change-password.dto";
import { returnSuccess, returnError } from "../../common/util/response.handler";
import {
  ERROR_MESSAGES,
  SUCCESS_MESSAGES,
  UserRole,
} from "../../constants/ecommerce.constants";
import { OTP_MODULE_TYPES } from "../../constants/enums";
import * as bcrypt from "bcrypt";
import { Op } from "sequelize";

@Injectable()
export class EcommerceAuthService {
  constructor(
    @Inject(ECOMMERCE_USER_REPOSITORY)
    private readonly userRepository: typeof EcommerceUser,
    @Inject(ECOMMERCE_OTP_REPOSITORY)
    private readonly otpRepository: typeof EcommerceOtp,
    @Inject(OTP_MODULE_REPOSITORY)
    private readonly otpModuleRepository: typeof OtpModule,
    private readonly jwtService: JwtService
  ) {}

  async register(registerDto: RegisterDto) {
    try {
      const { email, name, password, phone, address } = registerDto;

      // Check if user already exists
      const existingUser = await this.userRepository.findOne({
        where: { email },
      });

      if (existingUser) {
        return returnError(true, ERROR_MESSAGES.USER_ALREADY_EXISTS);
      }

      // Create new user (password will be hashed by entity hook)
      const user = await this.userRepository.create({
        email,
        name,
        password,
        phone,
        address,
        role: UserRole.USER, // Default role
        isActive: true,
        isVerified: false,
      });

      // Generate and send OTP
      const otpResult = await this.generateAndSendOtp(user.email, "SignIn");
      if (otpResult.error) {
        return otpResult;
      }

      return returnSuccess(
        false,
        "Registration successful. Please verify OTP.",
        {
          email: user.email,
        }
      );
    } catch (error) {
      return returnError(true, error.message || "Error during registration");
    }
  }

  async login(loginDto: LoginDto) {
    try {
      const { email, password } = loginDto;

      // Find user by email
      console.log("Looking for user with email:", email);

      try {
        const allUsers = await this.userRepository.findAll();
        console.log("All users count:", allUsers.length);
        console.log(
          "All users emails:",
          allUsers.map((u) => u.email)
        );
      } catch (e) {
        console.error("Error fetching all users:", e);
      }

      const user = await this.userRepository.findOne({
        where: { email },
      });
      console.log("User found:", user ? "YES" : "NO");

      if (!user) {
        return returnError(true, ERROR_MESSAGES.INVALID_CREDENTIALS);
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

      // Prevent Admin from logging in to User Frontend
      if (user.role !== UserRole.USER) {
        return returnError(true, "Access denied. Admins cannot login here.");
      }

      // Generate and send OTP
      const otpResult = await this.generateAndSendOtp(user.email, "SignIn");
      if (otpResult.error) {
        return otpResult;
      }

      return returnSuccess(false, "Login successful. Please verify OTP.", {
        email: user.email,
      });
    } catch (error) {
      return returnError(true, error.message || "Error during login");
    }
  }

  async verifyOtp(verifyOtpDto: VerifyOtpDto) {
    try {
      const { email, otp, type } = verifyOtpDto;

      const user = await this.userRepository.findOne({
        where: { email },
      });

      if (!user) {
        return returnError(true, ERROR_MESSAGES.USER_NOT_FOUND);
      }

      const otpModule = await this.otpModuleRepository.findOne({
        where: { otpModule: type },
      });

      if (!otpModule) {
        return returnError(true, "Invalid OTP type");
      }

      const otpRecord = await this.otpRepository.findOne({
        where: {
          userId: user.id,
          otpModuleId: otpModule.id,
          otp,
          isUsed: false,
          expiresAt: { [Op.gt]: new Date() },
        },
        order: [["createdAt", "DESC"]],
      });

      if (!otpRecord) {
        return returnError(true, "Invalid or expired OTP");
      }

      // Mark OTP as used
      await otpRecord.update({ isUsed: true });

      // Mark user as verified
      if (!user.isVerified) {
        await user.update({ isVerified: true });
      }

      // Generate JWT token
      const token = this.generateToken(user);

      return returnSuccess(false, SUCCESS_MESSAGES.LOGIN_SUCCESS, {
        user: user.toJSON(),
        token,
      });
    } catch (error) {
      return returnError(true, error.message || "Error verifying OTP");
    }
  }

  async sendOtp(sendOtpDto: SendOtpDto) {
    try {
      const { email, type } = sendOtpDto;
      return await this.generateAndSendOtp(email, type);
    } catch (error) {
      return returnError(true, error.message || "Error sending OTP");
    }
  }

  async resendOtp(sendOtpDto: SendOtpDto) {
    try {
      const { email, type } = sendOtpDto;

      const user = await this.userRepository.findOne({ where: { email } });
      if (!user) return returnError(true, ERROR_MESSAGES.USER_NOT_FOUND);

      const otpModule = await this.otpModuleRepository.findOne({
        where: { otpModule: type },
      });

      if (otpModule) {
        await this.otpRepository.update(
          { isUsed: true },
          {
            where: {
              userId: user.id,
              otpModuleId: otpModule.id,
              isUsed: false,
            },
          }
        );
      }

      return await this.generateAndSendOtp(email, type);
    } catch (error) {
      return returnError(true, error.message || "Error resending OTP");
    }
  }

  private async generateAndSendOtp(email: string, type: string) {
    const user = await this.userRepository.findOne({ where: { email } });
    if (!user) return returnError(true, ERROR_MESSAGES.USER_NOT_FOUND);

    const otpModule = await this.otpModuleRepository.findOne({
      where: { otpModule: type },
    });
    if (!otpModule) {
      return returnError(true, "Invalid OTP type");
    }

    const otpValue = "123456";
    const expiresAt = new Date(Date.now() + 5 * 60 * 1000); // 5 minutes

    await this.otpRepository.create({
      userId: user.id,
      otp: otpValue,
      otpModuleId: otpModule.id,
      expiresAt,
      isUsed: false,
    });

    // Mock sending SMS/Email
    console.log(`OTP for ${user.email} (${type}): ${otpValue}`);

    return returnSuccess(false, "OTP sent successfully", { otp: otpValue });
  }

  async changePassword(userId: string, changePasswordDto: ChangePasswordDto) {
    try {
      const { currentPassword, newPassword } = changePasswordDto;

      // Find user
      const user = await this.userRepository.findByPk(userId);
      if (!user) {
        return returnError(true, ERROR_MESSAGES.USER_NOT_FOUND);
      }

      // Validate current password
      const isPasswordValid = await user.validatePassword(currentPassword);
      if (!isPasswordValid) {
        return returnError(true, ERROR_MESSAGES.INCORRECT_CURRENT_PASSWORD);
      }

      // Update password (will be hashed by entity hook)
      user.password = newPassword;
      await user.save();

      return returnSuccess(false, SUCCESS_MESSAGES.PASSWORD_CHANGED, null);
    } catch (error) {
      return returnError(true, error.message || "Error changing password");
    }
  }

  async validateUser(email: string): Promise<EcommerceUser | null> {
    return this.userRepository.findOne({
      where: { email },
    });
  }

  async findById(id: string): Promise<EcommerceUser | null> {
    return this.userRepository.findByPk(id);
  }

  async getProfile(userId: string) {
    try {
      const user = await this.userRepository.findByPk(userId, {
        attributes: { exclude: ["password"] },
      });
      if (!user) {
        return returnError(true, ERROR_MESSAGES.USER_NOT_FOUND);
      }
      return returnSuccess(false, SUCCESS_MESSAGES.USER_FETCHED, user.toJSON());
    } catch (error) {
      return returnError(true, error.message || "Error fetching profile");
    }
  }

  async updateProfile(userId: string, data: any) {
    try {
      const user = await this.userRepository.findByPk(userId);
      if (!user) {
        return returnError(true, ERROR_MESSAGES.USER_NOT_FOUND);
      }

      await user.update(data);

      return returnSuccess(
        false,
        SUCCESS_MESSAGES.PROFILE_UPDATED,
        user.toJSON()
      );
    } catch (error) {
      return returnError(true, error.message || "Error updating profile");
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
