import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';

export type HoagieDocument = HydratedDocument<Hoagie>;

@Schema({ timestamps: true })
export class Hoagie {
  @Prop({ required: true, trim: true })
  name: string;

  @Prop({ type: [String], default: [] })
  ingredients: string[];

  @Prop()
  picture?: string;

  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  creator: Types.ObjectId;
}

export const HoagieSchema = SchemaFactory.createForClass(Hoagie);


