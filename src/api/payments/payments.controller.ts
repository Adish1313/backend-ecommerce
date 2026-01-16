import { Controller, Post, Body, UseGuards, Res } from "@nestjs/common";
import { PaymentsService } from "./payments.service";
import { CreatePaymentIntentDto } from "./dto/create-payment-intent.dto";
import { AuthGuard } from "@nestjs/passport";
import { Response } from "express";
import {
  successResponse,
  failResponse,
} from "../../common/util/response.handler";

@Controller("payments")
export class PaymentsController {
  constructor(private readonly paymentsService: PaymentsService) {}

  @Post("create-payment-intent")
  @UseGuards(AuthGuard("jwt"))
  async createPaymentIntent(
    @Body() createPaymentIntentDto: CreatePaymentIntentDto,
    @Res() res: Response
  ) {
    try {
      const result = await this.paymentsService.createPaymentIntent(
        createPaymentIntentDto.amount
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
