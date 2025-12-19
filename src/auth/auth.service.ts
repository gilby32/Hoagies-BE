import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User, UserDocument } from '../users/schemas/user.schema';
import { SignInDto } from './dto/sign-in.dto';

@Injectable()
export class AuthService {
  constructor(
    @InjectModel(User.name) private readonly userModel: Model<UserDocument>,
  ) {}

  /**
   * Mock sign-in:
   * - If user exists by email -> return it
   * - If not -> create it (requires name)
   * - Return a mock accessToken (the userId) so clients can send `Authorization: Bearer <userId>`
   */
  async signIn(dto: SignInDto) {
    const email = dto.email.trim().toLowerCase();

    const existing = await this.userModel.findOne({ email }).lean();
    if (existing) {
      return {
        accessToken: String(existing._id),
        user: existing,
      };
    }

    if (!dto.name?.trim()) {
      throw new BadRequestException('Error with the email');
    }

    const created = await this.userModel.create({ name: dto.name.trim(), email });
    const user = await this.userModel.findById(created._id).lean();
    if (!user) {
      // Extremely unlikely, but keeps typing + behavior safe.
      throw new BadRequestException('Could not create user');
    }

    return {
      accessToken: String(user._id),
      user,
    };
  }
}


