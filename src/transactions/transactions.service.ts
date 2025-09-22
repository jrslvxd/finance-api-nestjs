import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import {
  Transaction,
  TransactionDocument,
} from './schemas/transactions.schemas';
import { CreateTransactionDto } from './dto/create-transaction.dto';
import { UpdateTransactionDto } from './dto/update-transaction.dto';

@Injectable()
export class TransactionsService {
  constructor(
    @InjectModel(Transaction.name)
    private readonly transactionModel: Model<TransactionDocument>,
  ) {}

  // Create a new transaction
  async create(
    createTransactionDTO: CreateTransactionDto,
  ): Promise<Transaction> {
    const newTransaction = new this.transactionModel(createTransactionDTO);
    return newTransaction.save();
  }

  // Get all transactions
  async findAll(): Promise<Transaction[]> {
    return this.transactionModel.find().exec();
  }

  // Get a single transaction by ID
  async findOne(id: string): Promise<Transaction> {
    const transaction = await this.transactionModel.findById(id).exec();
    // Thow exception if not found
    if (!transaction) {
      throw new Error('Transaction not found');
    }
    return transaction;
  }

  // Update a transaction by ID
  async update(
    id: string,
    UpdateTransactionDto: UpdateTransactionDto,
  ): Promise<Transaction> {
    const existingTransaction = await this.transactionModel
      .findByIdAndUpdate(id, UpdateTransactionDto, { new: true })
      .exec();

    if (!existingTransaction) {
      throw new Error('Transaction not found');
    }
    return existingTransaction;
  }

  // Delete a transaction by ID
  async delete(id: string): Promise<Transaction> {
    const deletedTransaction = await this.transactionModel
      .findByIdAndDelete(id)
      .exec();
    if (!deletedTransaction) {
      throw new Error('Transaction not found');
    }
    return deletedTransaction;
  }
}
