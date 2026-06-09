import { Module } from '@nestjs/common';
import { TransactionContextService } from './services/transaction-context.service';
import { TransactionService } from './services/transaction.service';

@Module({
    providers: [TransactionContextService, TransactionService],
    exports: [TransactionContextService, TransactionService],
})
export class DatabaseModule {}
