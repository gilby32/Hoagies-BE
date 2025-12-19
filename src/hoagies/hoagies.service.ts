import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { parsePagination } from '../common/pagination/pagination';
import { User, UserDocument } from '../users/schemas/user.schema';
import { Comment, CommentDocument } from '../comments/schemas/comment.schema';
import { CreateHoagieDto } from './dto/create-hoagie.dto';
import { Hoagie, HoagieDocument } from './schemas/hoagie.schema';

@Injectable()
export class HoagiesService {
  constructor(
    @InjectModel(Hoagie.name) private readonly hoagieModel: Model<HoagieDocument>,
    @InjectModel(User.name) private readonly userModel: Model<UserDocument>,
    @InjectModel(Comment.name) private readonly commentModel: Model<CommentDocument>,
  ) {}

  async create(dto: CreateHoagieDto, creatorId: string) {
    const creatorExists = await this.userModel.exists({
      _id: new Types.ObjectId(creatorId),
    });
    if (!creatorExists) throw new NotFoundException('Creator user not found');

    const hoagie = await this.hoagieModel.create({
      name: dto.name,
      ingredients: dto.ingredients,
      picture: dto.picture,
      creator: new Types.ObjectId(creatorId),
    });

    return this.hoagieModel.findById(hoagie._id).populate('creator').lean();
  }

  async findAll(query: { page?: string | number; limit?: string | number }) {
    const { page, limit, skip } = parsePagination(query);

    const [items, total] = await Promise.all([
      this.hoagieModel
        .find()
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .populate('creator')
        .lean(),
      this.hoagieModel.countDocuments(),
    ]);

    const ids = items.map((h) => h._id).filter(Boolean);
    const counts =
      ids.length === 0
        ? []
        : await this.commentModel.aggregate<{ _id: Types.ObjectId; count: number }>([
            { $match: { hoagie: { $in: ids } } },
            { $group: { _id: '$hoagie', count: { $sum: 1 } } },
          ]);

    const countMap = new Map<string, number>(
      counts.map((c) => [String(c._id), c.count]),
    );

    const data = items.map((h) => ({
      ...h,
      commentCount: countMap.get(String(h._id)) ?? 0,
    }));

    return { data, meta: { page, limit, total } };
  }

  async findOne(id: string) {
    const hoagie = await this.hoagieModel.findById(id).populate('creator').lean();
    if (!hoagie) throw new NotFoundException('Hoagie not found');

    const counts = await this.commentModel.aggregate<{ _id: Types.ObjectId; count: number }>([
      { $match: { hoagie: new Types.ObjectId(id) } },
      { $group: { _id: '$hoagie', count: { $sum: 1 } } },
    ]);

    return {
      ...hoagie,
      commentCount: counts[0]?.count ?? 0,
    };
  }
}


