import { Injectable } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import Stripe from "stripe";
import { returnSuccess, returnError } from "../../common/util/response.handler";

@Injectable()
export class PaymentsService {
  private stripe: Stripe;

  constructor(private configService: ConfigService) {
    this.stripe = new Stripe(
      this.configService.get<string>("STRIPE_SECRET_KEY"),
      {
        apiVersion: "2022-11-15" as any,
      }
    );
  }

  async createPaymentIntent(amount: number) {
    try {
      const paymentIntent = await this.stripe.paymentIntents.create({
        amount: Math.round(amount * 100), // Stripe expects amount in cents
        currency: "usd",
        payment_method_types: ["card"],
      });

      return returnSuccess(false, "Payment intent created", {
        clientSecret: paymentIntent.client_secret,
      });
    } catch (error) {
      return returnError(
        true,
        error.message || "Error creating payment intent"
      );
    }
  }
}
