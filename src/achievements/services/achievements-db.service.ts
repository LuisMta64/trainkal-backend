import { Injectable } from '@nestjs/common';
import { Achievement } from '../entities/achievement.entity';
import { BaseQueryService } from 'src/_shared/database/services/generic-bd.service';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TransactionContextService } from 'src/_shared/database/services/transaction-context.service';

@Injectable()
export class AchievementsDbService extends BaseQueryService<Achievement> {
    constructor(
        @InjectRepository(Achievement)
        repository: Repository<Achievement>,
        txContext: TransactionContextService,
    ) { super(repository, txContext) }
}
