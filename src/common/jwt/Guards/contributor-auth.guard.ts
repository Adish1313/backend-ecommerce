/* eslint-disable prettier/prettier */
import { Injectable } from "@nestjs/common";
import { AuthGuard } from "@nestjs/passport";
import { ROLE } from "src/constants/enums";

@Injectable()
export class ContributorAuthGuard extends AuthGuard("contributor") {
  constructor() {
    super([ROLE.CONTRIBUTOR]); // Restrict to contributor role
  }
}
