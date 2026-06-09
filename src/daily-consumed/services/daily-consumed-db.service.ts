import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Between, FindOptionsRelations, Repository } from 'typeorm';
import { BaseQueryService } from 'src/_shared/database/services/generic-bd.service';
import { Pagination } from 'src/_shared/shared/dto/pagination.dto';
import { User } from 'src/users/entities/user.entity';
import { DailyConsumed } from '../entities/daily-consumed.entity';
import { CreateDailyConsumedDto, UpdateDailyConsumedDto } from '../dto/daily-consumed.dto';
import { SearchDailyDto } from '../dto/daily.consumed.search';
import { TransactionContextService } from 'src/_shared/database/services/transaction-context.service';


@Injectable()
export class DailyConsumedDbService extends BaseQueryService<DailyConsumed> {

    constructor(
        @InjectRepository(DailyConsumed)
        repository: Repository<DailyConsumed>,
        txContext: TransactionContextService,
    ) { super(repository, txContext) }


    // public async getById(id: string, relations: string[] = []) {
    //     const daily = await this.findOneWhere()
    //     return daily ?? undefined;
    // }

    async updateById(id: string, updateDto: UpdateDailyConsumedDto) {
        const repo = this.getRepo();
        const { ...rest } = updateDto;
        const daily = await repo.findOne({ where: { id } });
        if (!daily) return undefined;
        repo.merge(daily, rest);
        return await repo.save(daily);
    }


    async getYesterdayByUser(userId: string, relations?: FindOptionsRelations<DailyConsumed>) {
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        yesterday.setHours(0, 0, 0, 0);

        const endOfYesterday = new Date(yesterday);
        endOfYesterday.setHours(23, 59, 59, 999);

        return this.findOneWhere( { user: { id: userId }, date: Between(yesterday, endOfYesterday) }, relations )
    }

    public async insert(createDailyDto: CreateDailyConsumedDto) {
        const repo = this.getRepo();
        const { userId, ...dailyToInsert } = createDailyDto;

        const meal = repo.create({
            ...dailyToInsert,
            user: { id: userId } as User
        });
        return await repo.save(meal);
    }


    public async getMineByToday(userId: string, relations?: FindOptionsRelations<DailyConsumed>) {
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        return this.getRepo().findOne({
            where: {
                date: today,
                user: { id: userId }
            },
            relations
        });
    }



    public async getLastMonthNutrition( userId: string) {
        const today = new Date();
        const lastMonth = new Date();
        lastMonth.setDate(lastMonth.getDate() - 30);

        return this.findWhere( { date: Between( lastMonth, today ) } );
    }




    public async saveChanges(daily: DailyConsumed) {
        if (!daily) return undefined;
        return await this.getRepo().save(daily);
    }


    async updateSumStats(mealId: string, totals: { calories: number; protein: number; carbohydrates: number; sugar: number; fat: number, sodium: number }) {
        return await this.getRepo()
            .createQueryBuilder()
            .update('daily_consumed') // Nombre de la tabla
            .set({
                // Usamos una función para que SQL haga la suma: campo = campo + valor
                calories: () => `calories + ${totals.calories}`,
                protein: () => `protein + ${totals.protein}`,
                carbohydrates: () => `carbohydrates + ${totals.carbohydrates}`,
                sugar: () => `sugar + ${totals.sugar}`,
                fat: () => `fat + ${totals.fat}`,
                sodium: () => `sodium + ${totals.sodium}`,
            })
            .where("id = :id", { id: mealId })
            .execute();
    }

    //* PRESICION METHODS
    public async getByQueryParamsByUser(searchBy: SearchDailyDto, userId: string, pagination: Pagination, relations?: FindOptionsRelations<DailyConsumed>) {
        return this.findQB('user', (qb, alias) => {
            qb.andWhere(`(
                        (${alias}.userId) = (:userId)
                    ) `, { userId });
        }, pagination, relations)
    }
}
