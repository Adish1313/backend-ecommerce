/* eslint-disable prettier/prettier */
import { Injectable, UnauthorizedException } from "@nestjs/common";
import { PassportStrategy } from "@nestjs/passport";
import { ExtractJwt, Strategy } from "passport-jwt";

import { decodeToken } from "src/common/util/utility";
import { ROLE } from "src/constants/enums";
import { MyService as RedisService } from "../../redis/redis.service";

@Injectable()
export class CompositeJwtStrategy extends PassportStrategy(
  Strategy,
  "composite"
) {
  constructor(
    // private readonly maintainerService: MaintainerService,
    private readonly redisService: RedisService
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
      const decodedToken: any = await decodeToken(token);

      if (decodedToken?.error) {
        throw new UnauthorizedException("Invalid token");
      }

      // Redis token presence check
      const userId = decodedToken?.id;
      const role = decodedToken.role;
      const redisKey = `${userId}-${role}-token`;
      const cached = await this.redisService.get(redisKey);
      if (!cached) {
        throw new UnauthorizedException("Invalid or expired token");
      }
      if (cached !== token) {
        throw new UnauthorizedException("Token mismatch");
      }
      // Find the maintainer using the ID from the JWT payload
      // const maintainer = await this.maintainerService.findOneById(payload.id);
      // if (!maintainer || maintainer.error) {
      //   return done(null, false, {
      //     message: "Maintainer not found or inactive",
      //   });
      // }

      // // Log the role check decision
      // if (
      //   ![ROLE.BOARD, ROLE.CONTRIBUTOR, ROLE.VALIDATOR, ROLE.CENTER].includes(
      //     payload.role
      //   )
      // ) {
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
