/* eslint-disable prettier/prettier */
import { Injectable } from "@nestjs/common";
import { AuthGuard } from "@nestjs/passport";
import { ROLE } from "src/constants/enums";

@Injectable()
export class BoardAuthGuard extends AuthGuard("board") {
	constructor(
	) {
		super([ROLE.BOARD]);
	}
}
