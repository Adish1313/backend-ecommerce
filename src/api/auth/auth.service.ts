import { Inject, Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { User } from '../../common/entities/user.entity';
import { Otp } from '../../common/entities/otp.entity';
import { OtpModule } from '../../common/entities/otp-module.entity';
import { RefreshToken } from '../../common/entities/refresh-token.entity';
import { LoginDto, OtpDto, SendOtpDto, SignupDto } from './dto/create-auth.dto';
import * as bcrypt from 'bcrypt';
import { returnError, returnSuccess } from 'src/common/util/response.handler';
import { Op } from 'sequelize';

@Injectable()
export class AuthService {
  constructor(
    @Inject('USER_REPOSITORY') private readonly userRepo: typeof User,
    @Inject('OTP_REPOSITORY') private readonly otpRepo: typeof Otp,
    @Inject('OTP_MODULE_REPOSITORY')
    private readonly otpModuleRepo: typeof OtpModule,
    @Inject('REFRESH_TOKEN_REPOSITORY')
    private readonly refreshTokenRepo: typeof RefreshToken,
    private readonly jwtService: JwtService,
  ) {}

  async signup(data: SignupDto) {
    try {
      const existingUser = await this.userRepo.findOne({
        where: { email: data.email },
      });
      if (existingUser) {
        return returnError(true, 'User already exists');
      }
      const hashedPassword = await bcrypt.hash(data.password, 10);
      const user = await this.userRepo.create({
        ...data,
        password: hashedPassword,
        isVerified: false,
      });

      // Generate and send OTP
      const otpRes = await this.generateAndSendOtp(user, 'SignIn'); // Assuming 'SignIn' is used for verification or create a new type
      if (otpRes.error) return otpRes;

      return returnSuccess(
        false,
        'User created successfully. Please verify OTP.',
        { userId: user.id },
      );
    } catch (error) {
      return returnError(true, error.message);
    }
  }

  async login(data: LoginDto) {
    try {
      const user = await this.userRepo.findOne({
        where: { email: data.email },
      });
      console.log("user is::::::::",user);
      if (!user) {
        return returnError(true, 'User not found');
      }
      if (!user.isVerified) {
        return returnError(true, 'User is not verified. Please verify OTP.');
      }

      const isMatch = await bcrypt.compare(data.password, user.password);
      if (!isMatch) {
        return returnError(true, 'Invalid credentials');
      }
      console.log("ismatch:::",isMatch);

      const tokens = await this.generateTokens(user);
      return returnSuccess(false, 'Login successful', { ...tokens, user });
    } catch (error) {
      return returnError(true, error.message);
    }
  }

  async sendOtp(data: SendOtpDto) {
    try {
      const user = await this.userRepo.findOne({
        where: { email: data.email },
      });
      if (!user) {
        return returnError(true, 'User not found');
      }

      return await this.generateAndSendOtp(user, data.type);
    } catch (error) {
      return returnError(true, error.message);
    }
  }

  async verifyOtp(data: OtpDto) {
    try {
      const user = await this.userRepo.findOne({
        where: { email: data.email },
      });
      if (!user) {
        return returnError(true, 'User not found');
      }

      const otpModule = await this.otpModuleRepo.findOne({
        where: { otpModule: data.type },
      });
      if (!otpModule) {
        return returnError(true, 'Invalid OTP type');
      }

      const otpRecord = await this.otpRepo.findOne({
        where: {
          userId: user.id,
          otpModuleId: otpModule.id,
          otp: data.otp,
          isUsed: false,
          expiresAt: { [Op.gt]: new Date() },
        },
        order: [['createdAt', 'DESC']],
      });

      if (!otpRecord) {
        return returnError(true, 'Invalid or expired OTP');
      }

      // Mark OTP as used
      await otpRecord.update({ isUsed: true });

      // Mark user as verified
      if (!user.isVerified) {
        await user.update({ isVerified: true });
      }

      const tokens = await this.generateTokens(user);

      return returnSuccess(false, 'OTP verified successfully', tokens);
    } catch (error) {
      return returnError(true, error.message);
    }
  }

  async resendOtp(data: SendOtpDto) {
    // Invalidate previous OTPs logic can be added here if needed,
    // but since we check for isUsed and expiry, it might be implicit.
    // Explicit invalidation:
    const user = await this.userRepo.findOne({ where: { email: data.email } });
    if (!user) return returnError(true, 'User not found');

    const otpModule = await this.otpModuleRepo.findOne({
      where: { otpModule: data.type },
    });
    if (otpModule) {
      await this.otpRepo.update(
        { isUsed: true },
        {
          where: { userId: user.id, otpModuleId: otpModule.id, isUsed: false },
        },
      );
    }

    return await this.generateAndSendOtp(user, data.type);
  }

  private async generateAndSendOtp(user: User, type: string) {
    const otpModule = await this.otpModuleRepo.findOne({
      where: { otpModule: type },
    });
    if (!otpModule) {
      return returnError(true, 'Invalid OTP type');
    }

    const otpValue = '123456';
    const expiresAt = new Date(Date.now() + 5 * 60 * 1000); // 5 minutes

    await this.otpRepo.create({
      userId: user.id,
      otp: otpValue,
      otpModuleId: otpModule.id,
      expiresAt,
      isUsed: false,
    });

    // Mock sending SMS/Email
    console.log(`OTP for ${user.email} (${type}): ${otpValue}`);

    if (user.mobileNumber) {
      await this.sendOtpViaSms(user.mobileNumber, otpValue);
    }

    return returnSuccess(false, 'OTP sent successfully', { otp: otpValue });
  }

  private async sendOtpViaSms(mobileNumber: string, otp: string) {
    try {
      const accountSid = process.env.TWILIO_ACCOUNT_SID;
      const authToken = process.env.TWILIO_AUTH_TOKEN;
      const client = require('twilio')(accountSid, authToken);

      await client.messages.create({
        body: `Your OTP is: ${otp}`,
        from: process.env.TWILIO_PHONE_NUMBER,
        to: mobileNumber,
      });
    } catch (error) {
      console.error('Error sending OTP via SMS:', error);
      // Don't throw error to avoid blocking the flow, just log it
    }
  }

  private async generateTokens(user: User) {
    const payload = { id: user.id, email: user.email };
    const accessToken = this.jwtService.sign(payload, { expiresIn: '15m' });
    const refreshToken = this.jwtService.sign(payload, { expiresIn: '7d' });

    await this.refreshTokenRepo.create({
      userId: user.id,
      token: refreshToken,
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days
    });

    return { accessToken, refreshToken };
  }
}
