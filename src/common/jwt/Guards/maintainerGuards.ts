/* eslint-disable prettier/prettier */
import { Injectable } from "@nestjs/common";
import { ExamMaintainerRole } from "src/constants/enums";
import { RoleBasedAuthGuard } from "./RoleBasedAuthGuard";

@Injectable()
export class MaintainerAuthGuard extends RoleBasedAuthGuard {
	constructor() {
		super([ExamMaintainerRole.CONTRIBUTORS, ExamMaintainerRole.VALIDATORS]);
	}
}
