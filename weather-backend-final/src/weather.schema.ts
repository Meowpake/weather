import { Schema, Prop, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema()
export class Weather extends Document {
  @Prop({ required: true })
  city: string;

  @Prop({ required: true })
  temperature: number;

  @Prop({ required: true })
  condition: string;

  @Prop({ default: Date.now })
  timestamp: Date;
}

export const WeatherSchema = SchemaFactory.createForClass(Weather);