import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BaseQueryService } from 'src/_shared/database/services/generic-bd.service';
import { Pagination } from 'src/_shared/shared/dto/pagination.dto';
import { Meal } from '../entities/meal.entity';
import { CreateMealAlimentDto } from '../dto/create-meal.dto';
import { UpdateMealDto } from '../dto/update-meal.dto';
import { SearchMealDto } from '../dto/search-meal.dto';
import { Aliment } from 'src/aliments/entities/aliment.entity';
import { User } from 'src/users/entities/user.entity';
import { MealContent } from '../entities/meal-content.entity';
import { CreateMealContentAiDto, CreateMealContentAlimentDto } from '../dto/create-content.dto';
import { SumContent } from '../interfaces/sumcontent.interface';
import { TransactionContextService } from 'src/_shared/database/services/transaction-context.service';


@Injectable()
export class MealsContentDbService extends BaseQueryService<MealContent> {

    constructor(
        @InjectRepository(MealContent)
        repository: Repository<MealContent>,
        txContext: TransactionContextService,
    ) { super(repository, txContext) }


    async insert(createMealContentDto: CreateMealContentAlimentDto | CreateMealContentAiDto ){
        const meal = this.repository.create({
            ...createMealContentDto,
            meal: { id: createMealContentDto.mealId } as Meal,
            aliment: 'alimentId' in createMealContentDto ? ({ id: createMealContentDto.alimentId } as Aliment) : undefined
        });
        return await this.getRepo().save(meal)
    }
}
