import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { FindOptionsRelations, Repository } from 'typeorm';
import { BaseQueryService } from 'src/_shared/database/services/generic-bd.service';
import { Pagination } from 'src/_shared/shared/dto/pagination.dto';
import { DailyGoal } from '../entities/daily-goal.entity';
import { CreateDailyGoalDto, UpdateDailyGoalDto } from '../dto/daily-goal.dto';
import { User } from 'src/users/entities/user.entity';
import { EntityManager } from 'typeorm';
import { TransactionContextService } from 'src/_shared/database/services/transaction-context.service';

@Injectable()
export class DailyGoalDbService extends BaseQueryService<DailyGoal> {

    constructor(
        @InjectRepository(DailyGoal)
        repository: Repository<DailyGoal>,
        txContext: TransactionContextService,
    ) { super(repository, txContext) }


    public async getById(id: string, relations?: FindOptionsRelations<DailyGoal>) {
        const user = await this.repository.findOne({
            where: { id },
            relations
        })
        return user ?? undefined;
    }

    async updateById(id: string, updateDto: UpdateDailyGoalDto) {
        const { ...rest } = updateDto;
        const aliment = await this.repository.findOne({ where: { id } });
        if (!aliment) return undefined;
        this.repository.merge(aliment, rest);
        return await this.repository.save(aliment);
    }
    async deactivateAllGoalsByUser(userId: string){
        return await this.repository.update({ user: { id: userId } }, { isActive: false });
    }

    public async deactiveById(id: string) {
        const aliment = await this.repository.findOneBy({ id })
        if (!aliment) return undefined;
        aliment.isActive = false;
        await this.repository.save(aliment)
        return aliment;
    }

    public async insert(createMealDto: CreateDailyGoalDto) {
        const { userId, ...mealToInsert } = createMealDto;

        const meal = this.repository.create({
            ...mealToInsert,
            user: { id: userId } as User,
        });
        return await this.repository.save(meal);
    }

    public async insertManyFast(createAlimentsDto: CreateDailyGoalDto[]) {
        const aliment = this.repository.create(createAlimentsDto);
        return await this.repository.save(aliment)
    }


    public async saveChanges(aliment: DailyGoal) {
        if (!aliment) return undefined;
        return await this.repository.save(aliment);
    }



    //* PRESICION METHODS
    // public async getByQueryParams(searchBy: SearchAlimentDto, pagination: Pagination) {
    //     return this.findQB('user', (qb, alias) => {
    //         if (searchBy.identifier) {
    //             qb.andWhere(`(
    //                     (${alias}.name) ILIKE (:identifier) OR 
    //                     (${alias}.brand) ILIKE (:identifier)
    //                 ) `, { identifier: `%${searchBy.identifier}%` })
    //         }
    //         if (searchBy.category) {
    //             qb.andWhere(`(
    //                     (${alias}.category) = (:category)
    //                 )`,{ category: searchBy.category })
    //         }
    //     }, pagination, [])
    // }
}
