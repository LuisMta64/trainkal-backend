import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Between, FindOptionsRelations, RelationOptions, Repository } from 'typeorm';
import { BaseQueryService } from 'src/_shared/database/services/generic-bd.service';
import { Meal } from '../entities/meal.entity';
import { CreateMealAiDto, CreateMealAlimentDto } from '../dto/create-meal.dto';
import { TypeMeal } from '../enum/type-meal.enum';
import { Pagination } from 'src/_shared/shared/dto/pagination.dto';
import { TransactionContextService } from 'src/_shared/database/services/transaction-context.service';

@Injectable()
export class MealsDbService extends BaseQueryService<Meal> {

    constructor(
        @InjectRepository(Meal)
        repository: Repository<Meal>,
        txContext: TransactionContextService,
    ) { super(repository, txContext) }


    getById(id: string, relations?: FindOptionsRelations<Meal>) {
        return this.findOneWhere({ id }, relations)
    }

    async insert(createMealDto: CreateMealAiDto | CreateMealAlimentDto) {
        const meal = await this.repository.create({
            user: { id: createMealDto.userId },
            type: createMealDto.type
        })
        return await this.getRepo().save(meal)
    }

    async updateSumStats(mealId: string, totals: { calories: number; protein: number; carbohydrates: number; sugar: number; fat: number, sodium: number }) {
        return await this.getRepo()
            .createQueryBuilder()
            .update('meal') // Nombre de la tabla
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

    async getByUserAndTypeToday(userId: string, typeMeal: TypeMeal, relations?: FindOptionsRelations<Meal>,) {
        const startDay = new Date()
        startDay.setHours(0, 0, 0, 0);
        const endDay = new Date()
        endDay.setHours(23, 59, 59, 999);
        return await this.findOneWhere({ user: { id: userId }, type: typeMeal, createdAt: Between(startDay, endDay) }, relations)
    }

    async getTodayByUser(userId: string, pagination: Pagination, relations?: FindOptionsRelations<Meal>,) {
        const startDay = new Date()
        startDay.setHours(0, 0, 0, 0);
        const endDay = new Date()
        endDay.setHours(23, 59, 59, 999);
        return await this.findWhere({ user: { id: userId }, createdAt: Between(startDay, endDay) }, pagination, relations)
    }

    public async saveChanges(daily: Meal) {
        if (!daily) return undefined;
        return await this.getRepo().save(daily);
    }
}
