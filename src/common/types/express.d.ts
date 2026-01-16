import { ROLE } from "../../constants/enums";

declare module "express-serve-static-core" {
  interface Request {
    user?: {
      id: string;
      role: ROLE;
      [key: string]: any;
    };
  }
}
