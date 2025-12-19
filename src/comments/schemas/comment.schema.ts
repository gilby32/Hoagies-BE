import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';

export type CommentDocument = HydratedDocument<Comment>;

@Schema({ timestamps: false })
export class Comment {
  @Prop({ required: true, trim: true })
  text: string;

  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  user: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'Hoagie', required: true })
  hoagie: Types.ObjectId;

  @Prop({ type: Date, default: () => new Date() })
  timestamp: Date;
}

export const CommentSchema = SchemaFactory.createForClass(Comment);


