import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type TransactionDocument = Transaction & Document;

export enum TransactionType {
  INCOME = 'income',
  EXPENSE = 'expense',
}

@Schema({ timestamps: true })
export class Transaction {
  @Prop({ required: true })
  description: string;

  @Prop({ required: true })
  amount: number;

  @Prop({ required: true, enum: Object.values(TransactionType) })
  type: TransactionType;

  @Prop({ default: false })
  isPayed: boolean;

  @Prop({ required: true })
  dueDate: Date;
}

export const TransactionSchema = SchemaFactory.createForClass(Transaction);
