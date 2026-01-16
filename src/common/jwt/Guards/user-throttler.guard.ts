import { Injectable, ExecutionContext } from "@nestjs/common";
import {
  ThrottlerGuard,
  ThrottlerModuleOptions,
  ThrottlerStorage,
} from "@nestjs/throttler";
import { Reflector } from "@nestjs/core";

@Injectable()
export class UserThrottlerGuard extends ThrottlerGuard {
  constructor(
    options: ThrottlerModuleOptions,
    storageService: ThrottlerStorage,
    reflector: Reflector
  ) {
    super(options, storageService, reflector);
  }

  /**
   * Override the generateKey method to use userId or fallback to IP.
   */
  protected generateKey(context: ExecutionContext): string {
    const request = context.switchToHttp().getRequest();

    // Extract user ID from request (Ensure authentication middleware has set request.user)
    const userId = request.user?.id || request.user?.sub; // Some auth systems use `sub` instead of `id`

    // Get IP address as a fallback
    const ip = request.ip || request.connection.remoteAddress;
    return userId ? `user-${userId}` : `ip-${ip}`;
  }
}
