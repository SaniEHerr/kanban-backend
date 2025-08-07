import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose, { Document } from 'mongoose';

@Schema({ timestamps: true })
export class Column extends Document {
  @Prop({ required: true })
  title: string;

  @Prop({ required: true, default: 0 })
  order: number;
}

export const ColumnSchema = SchemaFactory.createForClass(Column);
