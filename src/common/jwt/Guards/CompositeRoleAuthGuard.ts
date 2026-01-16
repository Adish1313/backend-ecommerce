/* eslint-disable prettier/prettier */
import { ForbiddenException, Injectable, UnauthorizedException } from "@nestjs/common";
import { AuthGuard } from "@nestjs/passport";

@Injectable()
export class CompositeRoleAuthGuard extends AuthGuard("composite") {
    constructor(private readonly requiredRoles: string[]) {
        super();
    }

    handleRequest(err, user, info) {
        if (err || !user) {
            throw new UnauthorizedException("You are not authenticated");
        }
        // Check if the user's role is in the required roles
        if (!this.requiredRoles.includes(user.role)) {
            throw new ForbiddenException("Forbidden: Insufficient permissions");
        }

        return user;
    }
}