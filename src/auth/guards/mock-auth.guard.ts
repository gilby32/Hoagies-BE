import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { Request } from 'express';
import { Types } from 'mongoose';

export type MockAuthUser = {
  _id: string;
};

type RequestWithUser = Request & { user?: MockAuthUser };

@Injectable()
export class MockAuthGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const req = context.switchToHttp().getRequest<RequestWithUser>();
    const auth = req.headers.authorization;

    if (!auth || !auth.toLowerCase().startsWith('bearer ')) {
      throw new UnauthorizedException('Missing Authorization header');
    }

    const token = auth.slice('bearer '.length).trim();
    if (!Types.ObjectId.isValid(token)) {
      throw new UnauthorizedException('Invalid token');
    }

    // Mock: token IS the userId
    req.user = { _id: token };
    return true;
  }
}


