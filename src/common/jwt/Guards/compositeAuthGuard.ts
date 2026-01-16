import { Injectable } from "@nestjs/common";
import { ROLE } from "src/constants/enums";
import { CompositeRoleAuthGuard } from "./CompositeRoleAuthGuard";

@Injectable()
export class CompositeAuthGuard extends CompositeRoleAuthGuard {
  constructor() {
    super([ROLE.BOARD, ROLE.CONTRIBUTOR, ROLE.VALIDATOR, ROLE.CENTER]);
  }
}
