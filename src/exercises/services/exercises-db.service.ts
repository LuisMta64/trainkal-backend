import { Injectable } from '@nestjs/common';
import { Exercise } from '../entities/exercise.entity';
import { BaseQueryService } from 'src/_shared/database/services/generic-bd.service';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TransactionContextService } from 'src/_shared/database/services/transaction-context.service';
import { CreateExerciseDto } from '../dto/exercise.dto';

@Injectable()
export class ExercisesDbService extends BaseQueryService<Exercise> {
    constructor(
        @InjectRepository(Exercise)
        repository: Repository<Exercise>,
        txContext: TransactionContextService,
    ) { super(repository, txContext) }



    public async insert(createExcerciseDto: CreateExerciseDto) {
        const exercise = this.getRepo().create(createExcerciseDto);
        return await this.getRepo().save(exercise);
    }

    public async insertMany(createExcerciseDto: CreateExerciseDto[]) {
        const exercise = this.getRepo().create(createExcerciseDto);
        return await this.getRepo().save(exercise);
    }
}
