import { Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { MealsDbService } from './meals-db.service';
import { AlimentsDbService } from 'src/aliments/services/aliment-db.service';
import { TokenPayload } from 'src/_shared/jwt-token/interfaces/jwt-payload.interface';
import { CreateMealAiDto, CreateMealAlimentDto } from '../dto/create-meal.dto';
import { MealsContentDbService } from './meals-content-db.service';
import { calculePerGrams } from 'src/_shared/shared/utils/scaler';
import { CreateMealContentAlimentDto } from '../dto/create-content.dto';
import { Pagination } from 'src/_shared/shared/dto/pagination.dto';
import { MealContent } from '../entities/meal-content.entity';
import { mealContentToResponse } from '../dto/meal-content.response';
import { TransactionService } from 'src/_shared/database/services/transaction.service';
import { DailyConsumedDbService } from 'src/daily-consumed/services/daily-consumed-db.service';
import { UsersDbService } from 'src/users/services/users-db.service';
import { Between } from 'typeorm';


@Injectable()
export class MealsLogicService {
    constructor(
        private readonly mealsDbService: MealsDbService,
        private readonly mealsContentDbService: MealsContentDbService,
        private readonly alimentsDbService: AlimentsDbService,
        private readonly dailyConsumedDbService: DailyConsumedDbService,
        private readonly usersDbService: UsersDbService,
        private readonly transactionService: TransactionService
    ) { }

    //* POST meals/aliment
    async createMealFromAliment(payload: TokenPayload, createMealDto: CreateMealAlimentDto ) {
        //! CREAMOS LA TRANSACCION, SON MULTIPLES OPERACIONES, POR LO QUE SI ALGO FALLA, 
        //! TENEMOS DE DAR ROLLBACK A LOS INSERT QUE YA SE "EJECUTARON"

        return await this.transactionService.run(async () => {
            createMealDto.userId = payload.id;   //! ASIGNAMOS LA MEAL AL USUARIO DEL TOKEN
            //! Primero buscamos si existe ya la meal, si ya existe no duplicamos, colocamos la comida dentro
            //! Si no existe insertamos -> Solo puede haber un tipo, de un dia, de una persona
            let meal = await this.mealsDbService.getByUserAndTypeToday(payload.id, createMealDto.type) 
            if (!meal) {
                meal = await this.mealsDbService.insert(createMealDto);
            }
            //! Si no existe mealsContent lo regresamos, no hay necesidad
            if (!createMealDto.mealContent || createMealDto.mealContent.length == 0) return meal

            //! Insertamos cada mealContent contenido en base de datos
            let insertedContents: MealContent[] = []
            for (const content of createMealDto.mealContent) {
                content.mealId = meal.id;
                insertedContents.push(await this.insertContentMealByAliment(content));
            }

            //! Sumamos totales de todos los mealContent que insertamos
            const totals = insertedContents.reduce((acc, curr) => ({
                protein: acc.protein + curr.protein,
                calories: acc.calories + curr.calories,
                carbohydrates: acc.carbohydrates + curr.carbohydrates,
                sugar: acc.sugar + curr.sugar,
                fat: acc.fat + curr.fat,
                sodium: acc.sodium + curr.sodium,
            }), { protein: 0, calories: 0, carbohydrates: 0, sugar: 0, fat: 0, sodium: 0 });

            //! Actualizamos los datos en las tablas Daily y Meal
            await this.updateNutritionalTotals(payload.id, meal.id, totals);
            return meal
        })

    }


    //* POST meals/ai
    async createMealFromAi(payload: TokenPayload, createMealDto: CreateMealAiDto ) {
        //! CREAMOS LA TRANSACCION, SON MULTIPLES OPERACIONES, POR LO QUE SI ALGO FALLA, 
        //! TENEMOS DE DAR ROLLBACK A LOS INSERT QUE YA SE "EJECUTARON"
        
        return await this.transactionService.run(async () => {
            createMealDto.userId = payload.id;   //! ASIGNAMOS LA MEAL AL USUARIO DEL TOKEN

            //! Primero buscamos si existe ya la meal, si ya existe no duplicamos, colocamos la comida dentro
            //! Si no existe insertamos -> Solo puede haber un tipo, de un dia, de una persona
            let meal = await this.mealsDbService.getByUserAndTypeToday(payload.id, createMealDto.type) 
            if (!meal) {
                meal = await this.mealsDbService.insert(createMealDto)
            }
            //! Si no existe mealsContent lo regresamos, no hay necesidad
            if (!createMealDto.mealContent || createMealDto.mealContent.length == 0) return meal

            //! Insertamos cada mealContent contenido en base de datos
            let insertedContents: MealContent[] = []
            for (const content of createMealDto.mealContent) {
                content.mealId = meal.id;
                insertedContents.push(await this.mealsContentDbService.insert(content));
            }

            //! Sumamos totales de todos los mealContent que insertamos
            const totals = insertedContents.reduce((acc, curr) => ({
                protein: acc.protein + curr.protein,
                calories: acc.calories + curr.calories,
                carbohydrates: acc.carbohydrates + curr.carbohydrates,
                sugar: acc.sugar + curr.sugar,
                fat: acc.fat + curr.fat,
                sodium: acc.sodium + curr.sodium,
            }), { protein: 0, calories: 0, carbohydrates: 0, sugar: 0, fat: 0, sodium: 0 });

            //! Actualizamos los datos en las tablas Daily y Meal
            await this.updateNutritionalTotals(payload.id, meal.id, totals);
            return meal
        })

    }



    //* GET meals/:id/content
    async getMealsContentById(idMeal: string, payload: TokenPayload, pagination: Pagination) {
        const meal = await this.mealsDbService.getById(idMeal)
        if (!meal) throw new NotFoundException('The meal with id doesnt exist')

        const contents = await this.mealsContentDbService.findWhere({ meal: { id: idMeal } }, pagination, { aliment: true })

        return { data: contents.data.map(mealContentToResponse), total: contents.total }
    }

    //* GET meals/today
    async getMealsToday(payload: TokenPayload, pagination: Pagination) {
        const meal = await this.mealsDbService.getTodayByUser(payload.id, pagination)
        return meal
    }
    
    






    //* FUNCTION HELPERS
    private async insertContentMealByAliment(mealContentDto: CreateMealContentAlimentDto ): Promise<MealContent> {
        
        // ! Si se inserto por base de datos de alimentos, buscamos alimento y insertamos
        const aliment = await this.alimentsDbService.getById(mealContentDto.alimentId);
        if (!aliment) throw new NotFoundException(`El alimento con id ${mealContentDto.alimentId} no existe`)

        //? Asignamos el valor nutrimental real de lo consumido (REGLA DE 3 CONSUMIDO VS PORCION )
        mealContentDto.unit = aliment.unit;
        mealContentDto.calories = calculePerGrams(aliment.calories, aliment.portion, mealContentDto.quantity)
        mealContentDto.protein = calculePerGrams(aliment.protein, aliment.portion, mealContentDto.quantity)
        mealContentDto.carbohydrates = calculePerGrams(aliment.carbohydrates, aliment.portion, mealContentDto.quantity)
        mealContentDto.sugar = calculePerGrams(aliment.sugar, aliment.portion, mealContentDto.quantity)
        mealContentDto.fat = calculePerGrams(aliment.fat, aliment.portion, mealContentDto.quantity)
        mealContentDto.sodium = calculePerGrams(aliment.sodium, aliment.portion, mealContentDto.quantity)

        // console.log(mealContentDto.sodium)
        //! Insertamos el mealContent
        return await this.mealsContentDbService.insert(mealContentDto);
    }

    private async updateNutritionalTotals(userId: string, mealId: string, totals: any) {
        //! Actualizamos el meal stats
        await this.mealsDbService.updateSumStats(mealId, totals);

        //! Actualizamos el dailyNutrition (si no existe insertamos)
        let daily = await this.dailyConsumedDbService.getMineByToday(userId);
        if (!daily) {
            //* AQUI HAY QUE METER LA RACHA, CUANDO INSERTA POR PRIMERA VEZ EL DAILY CONSUMED
            const lastDayConsumedRegister = await this.dailyConsumedDbService.getYesterdayByUser( userId )
            
            //* BUSCAMOS EL USUARIO POR EL ID DEL TOKEN, HAGO LA VALIDACION POR SI LAS DUDAS
            const user = await this.usersDbService.findOneWhere({ id: userId })
            if(!user) throw new NotFoundException(`The user with id ${ userId } was not foun`)
            
            //* SI AYER NO TUVO REGISTRO RESETEAMOS A 0
            if(!lastDayConsumedRegister){ 
                user.streak = 0
            }
            // * COMO HOY SI ESTA REGISTRANDO SU PRIMERA COMIDA, SUMAMOS 1 
            user.streak += 1;
            await this.usersDbService.save(user);

            //* INSERTAMOS LA DAILY CONSUMED
            daily = await this.dailyConsumedDbService.insert({ userId });
        }
        await this.dailyConsumedDbService.updateSumStats(daily.id, totals);
    }

    


    














    // async createContentInAMeal(payload: TokenPayload, createMealContent: CreateMealContentDto, idMeal: string) {

    //     return await this.transactionService.run(async () => {
    //         // ? Checamos si la meal con ese Id si existe
    //         const meal = await this.mealsDbService.getById(idMeal, { user: true });
    //         if (!meal) throw new NotFoundException('Meal not found');
    //         // ? Checamos si es su meal para que le pueda añadir
    //         if (meal.user.id !== payload.id) throw new BadRequestException('Meal is not yours');

    //         createMealContent.mealId = idMeal;
    //         // ? Insertamos la Meal en BD
    //         const inserted = await this.insertContentMeal(createMealContent);

    //         //* Actualizamos acumulados de totales en las tablas (Meal y Daily)
    //         await this.updateNutritionalTotals(payload.id, idMeal, {
    //             protein: inserted.protein,
    //             calories: inserted.calories,
    //             carbohydrates: inserted.carbohydrates,
    //             sugar: inserted.sugar,
    //             fat: inserted.fat
    //         });

    //         return inserted;

    //     })

    // }
}
