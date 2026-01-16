/* eslint-disable prettier/prettier */
import { Injectable, UnauthorizedException } from "@nestjs/common";
import { PassportStrategy } from "@nestjs/passport";
import { ExtractJwt, Strategy } from "passport-jwt";

import { decodeToken } from "src/common/util/utility";
import { ROLE } from "src/constants/enums"; // Define roles
import { MyService as RedisService } from "../../redis/redis.service";
import { decode } from "punycode";

@Injectable()
export class BoardJwtStrategy extends PassportStrategy(Strategy, "board") {
  constructor(
    
  ) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: process.env.JWT_SECRET,
      passReqToCallback: true,
    });
  }

  async validate(req, payload, done) {
    try {
      const token = req.headers.authorization?.split(" ")[1];
      if (!token) return done(null, false, { message: "Token missing" });

      // Optional extra validation
      const decodedToken: any = await decodeToken(token);
      if (decodedToken?.error) {
        throw new UnauthorizedException("Invalid token");
      }

      // Redis token presence check (user-scoped key preferred)
      const userId = decodedToken.id;
      const role = decodedToken.role;
      const redisKey = `${userId}-${role}-token`;
      // const cached = await this.redisService.get(redisKey);
      // if (!cached) {
      //   throw new UnauthorizedException("Invalid or expired token");
      // }
      // if (cached !== token) {
      //   throw new UnauthorizedException("Token mismatch");
      // }

      // // Find the board user based on payload ID (modify as needed)
      // const boardUser = await this.boardService.findOneById(payload.id);
      // if (!boardUser) {
      //   return done(null, false, { message: "Board user not found" });
      // }
      // // Check if the role matches the expected one
      // if (payload.role !== ROLE.BOARD) {
      //   return done(null, false, {
      //     message: "Forbidden: Insufficient permissions",
      //   });
      // }

      return done(null, payload);
    } catch (error) {
      return done(error, false, { message: "Authentication failed" });
    }
  }
}
