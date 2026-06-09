import { Injectable } from '@nestjs/common';
import { DataSource, EntityManager } from 'typeorm';
import { TransactionContextService } from './transaction-context.service';

@Injectable()
export class TransactionService {
    constructor(
        private readonly dataSource: DataSource,
        private readonly txContext: TransactionContextService,
    ) { }

    async run<T>(callback: ( currentManager: EntityManager ) => Promise<T>): Promise<T> {
        return this.dataSource.transaction(async (manager) => {
            this.txContext.setManager(manager);
            return callback(manager);
        });
    }
}
