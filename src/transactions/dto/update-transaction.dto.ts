import { TransactionType } from '../schemas/transactions.schemas';

export class UpdateTransactionDto {
  readonly description?: string;
  readonly amout?: number;
  readonly type?: TransactionType;
  readonly isPayed?: boolean;
  readonly dueDate?: Date;
}
