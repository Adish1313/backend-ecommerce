/* eslint-disable prettier/prettier */
import { Injectable, UnauthorizedException } from "@nestjs/common";
import { PassportStrategy } from "@nestjs/passport";
import { ExtractJwt, Strategy } from "passport-jwt";
import { decodeToken } from "src/common/util/utility";
import { ROLE } from "src/constants/enums";
 // ✅ Adjust path
import { MyService as RedisService } from "../../redis/redis.service";

@Injectable()
export class ContributorJwtStrategy extends PassportStrategy(
  Strategy,
  "contributor"
) {
  constructor(
   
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
      if (!token) {
        return done(null, false, { message: "Token missing" });
      }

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

      // ✅ Verify the contributor exists
      // const contributor = await this.contributorService.findOneById(payload.id);
      // if (!contributor) {
      //   return done(null, false, { message: "Contributor not found" });
      // }

      // // ✅ Ensure this user has the correct role
      // if (payload.role !== ROLE.CONTRIBUTOR) {
      //   return done(null, false, {
      //     message: "Forbidden: Insufficient permissions",
      //   });
      // }

      // ✅ Return payload (attached as req.user)
      return done(null, payload);
    } catch (error) {
      return done(error, false, { message: "Authentication failed" });
    }
  }
}
