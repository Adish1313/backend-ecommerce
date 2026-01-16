/* eslint-disable prettier/prettier */
import { Injectable } from "@nestjs/common";
import { AuthGuard } from "@nestjs/passport";
import { ROLE } from "src/constants/enums";

@Injectable()
export class CenterAuthGuard extends AuthGuard("center") {
  constructor() {
    super([ROLE.CENTER]);
  }
}
