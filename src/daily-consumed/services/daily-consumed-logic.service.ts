import { Injectable, NotFoundException } from '@nestjs/common';
import { Pagination } from 'src/_shared/shared/dto/pagination.dto';
import { TokenPayload } from 'src/_shared/jwt-token/interfaces/jwt-payload.interface';
import { SearchUserDto } from 'src/users/dto/user.query';
import { dailyConsumedToResponse } from '../dto/daily-consumed.response';
import { DailyConsumedDbService } from './daily-consumed-db.service';
import { AddWaterConsumedDto } from '../dto/add-water-consumed.dto';

@Injectable()
export class DailyConsumedLogicService {
  
    constructor(
        private readonly dailyBdService: DailyConsumedDbService
    ){}

    async getDailyNutritionToday( tokenPayload: TokenPayload){
        const daily = await this.dailyBdService.getMineByToday(tokenPayload.id, { user: true });
        if(!daily) throw new NotFoundException('Theres no info for today')
        return dailyConsumedToResponse(daily)
    }


    async getDailyNutrition( tokenPayload: TokenPayload, pagination: Pagination, searchBy?: SearchUserDto ){
         if(searchBy){
            const { data, total } = await this.dailyBdService.getByQueryParamsByUser( searchBy, tokenPayload.id, pagination, { user: true })
            return { data: data.map(dailyConsumedToResponse), total }
        }
        const { data, total } = await this.dailyBdService.findWhere( { }, pagination, { user: true });
        return { data: data.map(dailyConsumedToResponse), total }
    }




    async sumWaterTodayMine( tokenPayload: TokenPayload, addWaterConsumeDto: AddWaterConsumedDto ){
        const todayNutrition = await this.dailyBdService.getMineByToday(tokenPayload.id)
        if(!todayNutrition){
            const inserted = await this.dailyBdService.insert({
                calories: 0,
                carbohydrates: 0,
                fat: 0,
                protein: 0,
                sugar: 0,
                waterLiters: addWaterConsumeDto.waterLiters,
                userId: tokenPayload.id
            })
            return dailyConsumedToResponse(inserted);
        }

        todayNutrition.waterLiters += addWaterConsumeDto.waterLiters;
        await this.dailyBdService.saveChanges(todayNutrition)

        return dailyConsumedToResponse( (await this.dailyBdService.findOneWhere({id: todayNutrition.id}, {user: true}))! )
    }
}
