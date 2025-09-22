import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { TransactionsModule } from './transactions/transactions.module';

@Module({
  imports: [
    MongooseModule.forRoot(
      'mongodb://root:password@localhost/finance-app?authSource=admin',
    ),
    TransactionsModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
