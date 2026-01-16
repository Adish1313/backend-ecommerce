import { Controller, Post, Body, Response, Get } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginDto, OtpDto, SendOtpDto, SignupDto } from './dto/create-auth.dto';
import {
  failResponse,
  successResponse,
} from '../../common/util/response.handler';
import { Response as IResponse } from 'express';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('signup')
  async signup(@Body() data: SignupDto, @Response() response: IResponse) {
    try {
      const res = await this.authService.signup(data);
      if (res?.error) throw res;
      return successResponse(res?.message, res?.data, response);
    } catch (err) {
      return failResponse(true, err?.message, response);
    }
  }

  @Post('login')
  async login(@Body() data: LoginDto, @Response() response: IResponse) {
    try {
      const res = await this.authService.login(data);
      if (res?.error) throw res;
      return successResponse(res?.message, res?.data, response);
    } catch (err) {
      return failResponse(true, err?.message, response);
    }
  }

  @Post('send_otp')
  async sendOtp(@Body() data: SendOtpDto, @Response() response: IResponse) {
    try {
      const res = await this.authService.sendOtp(data);
      if (res?.error) throw res;
      return successResponse(res?.message, res?.data, response);
    } catch (err) {
      return failResponse(true, err?.message, response);
    }
  }

  @Post('resend_otp')
  async resendOtp(@Body() data: SendOtpDto, @Response() response: IResponse) {
    try {
      const res = await this.authService.resendOtp(data);
      if (res?.error) throw res;
      return successResponse(res?.message, res?.data, response);
    } catch (err) {
      return failResponse(true, err?.message, response);
    }
  }

  @Post('verify_otp')
  async verifyOtp(@Body() data: OtpDto, @Response() response: IResponse) {
    try {
      const res = await this.authService.verifyOtp(data);
      if (res?.error) throw res;
      return successResponse(res?.message, res?.data, response);
    } catch (err) {
      return failResponse(true, err?.message, response);
    }
  }

  @Get('/health')
  async health(@Response() response: any) {
    try {
      return successResponse('service working', null, response);
    } catch (error) {
      return failResponse(true, error?.message, response);
    }
  }
}
