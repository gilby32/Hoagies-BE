import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { parsePagination } from '../common/pagination/pagination';
import { Hoagie, HoagieDocument } from '../hoagies/schemas/hoagie.schema';
import { User, UserDocument } from '../users/schemas/user.schema';
import { CreateCommentDto } from './dto/create-comment.dto';
import { Comment, CommentDocument } from './schemas/comment.schema';

@Injectable()
export class CommentsService {
  constructor(
    @InjectModel(Comment.name) private readonly commentModel: Model<CommentDocument>,
    @InjectModel(User.name) private readonly userModel: Model<UserDocument>,
    @InjectModel(Hoagie.name) private readonly hoagieModel: Model<HoagieDocument>,
  ) {}

  async create(dto: CreateCommentDto, userId: string) {
    const [userExists, hoagieExists] = await Promise.all([
      this.userModel.exists({ _id: new Types.ObjectId(userId) }),
      this.hoagieModel.exists({ _id: new Types.ObjectId(dto.hoagie) }),
    ]);

    if (!userExists) throw new NotFoundException('User not found');
    if (!hoagieExists) throw new NotFoundException('Hoagie not found');

    const comment = await this.commentModel.create({
      text: dto.text,
      user: new Types.ObjectId(userId),
      hoagie: new Types.ObjectId(dto.hoagie),
      timestamp: new Date(),
    });

    return this.commentModel
      .findById(comment._id)
      .populate('user')
      .populate({ path: 'hoagie', populate: 'creator' })
      .lean();
  }

  async findAll(query: {
    page?: string | number;
    limit?: string | number;
    hoagieId?: string;
  }) {
    const { page, limit, skip } = parsePagination(query);

    const filter: Record<string, unknown> = {};
    if (query.hoagieId) filter.hoagie = new Types.ObjectId(query.hoagieId);

    const [items, total] = await Promise.all([
      this.commentModel
        .find(filter)
        .sort({ timestamp: -1 })
        .skip(skip)
        .limit(limit)
        .populate('user')
        .populate({ path: 'hoagie', populate: 'creator' })
        .lean(),
      this.commentModel.countDocuments(filter),
    ]);

    return { data: items, meta: { page, limit, total } };
  }
}


