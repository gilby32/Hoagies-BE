import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Comment, CommentSchema } from '../comments/schemas/comment.schema';
import { User, UserSchema } from '../users/schemas/user.schema';
import { HoagiesController } from './hoagies.controller';
import { HoagiesService } from './hoagies.service';
import { Hoagie, HoagieSchema } from './schemas/hoagie.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Hoagie.name, schema: HoagieSchema },
      { name: User.name, schema: UserSchema },
      { name: Comment.name, schema: CommentSchema },
    ]),
  ],
  controllers: [HoagiesController],
  providers: [HoagiesService],
})
export class HoagiesModule {}


