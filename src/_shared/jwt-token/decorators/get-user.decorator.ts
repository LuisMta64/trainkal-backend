import { createParamDecorator, ExecutionContext, InternalServerErrorException } from "@nestjs/common";
import { User } from "src/users/entities/user.entity";
import { TokenPayload } from "../interfaces/jwt-payload.interface";

export const GetPayload = createParamDecorator(
  (data: unknown, ctx: ExecutionContext): TokenPayload => {
    const request = ctx.switchToHttp().getRequest();
    const user = request.user as TokenPayload;
    if (!user) throw new InternalServerErrorException('Error user not found in decorator');
    return user;
  },
);