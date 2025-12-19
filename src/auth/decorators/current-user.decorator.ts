import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { MockAuthUser } from '../guards/mock-auth.guard';

export const CurrentUser = createParamDecorator(
  (_data: unknown, ctx: ExecutionContext): MockAuthUser | undefined => {
    const req = ctx.switchToHttp().getRequest<{ user?: MockAuthUser }>();
    return req.user;
  },
);


