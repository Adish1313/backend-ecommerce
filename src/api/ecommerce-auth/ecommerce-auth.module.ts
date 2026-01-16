import { Module } from "@nestjs/common";
import { JwtModule } from "@nestjs/jwt";
import { PassportModule } from "@nestjs/passport";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { EcommerceAuthController } from "./ecommerce-auth.controller";
import { EcommerceAuthService } from "./ecommerce-auth.service";
import { AllProviders } from "../../common/entities/entity.provider";
import { DatabaseModule } from "../../common/database/database.module";

@Module({
  imports: [
    DatabaseModule,
    PassportModule.register({ defaultStrategy: "jwt" }),
    JwtModule.registerAsync({
      imports: [ConfigModule],
      useFactory: async (configService: ConfigService) => ({
        secret: configService.get<string>("JWT_SECRET"),
        signOptions: {
          expiresIn: configService.get<string>("TOKEN_EXPIRATION") || "7d",
        },
      }),
      inject: [ConfigService],
    }),
  ],
  controllers: [EcommerceAuthController],
  providers: [EcommerceAuthService, ...AllProviders],
  exports: [EcommerceAuthService, JwtModule, PassportModule],
})
export class EcommerceAuthModule {}
