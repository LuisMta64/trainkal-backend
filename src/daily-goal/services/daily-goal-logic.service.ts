import { Injectable, NotFoundException } from '@nestjs/common';
import { TokenPayload } from 'src/_shared/jwt-token/interfaces/jwt-payload.interface';
import { DailyGoalResponse, dayGoalToResponse } from '../dto/daily-goal.response';
import { DailyGoalDbService } from './daily-goal-db.service';
import { CreateDailyGoalDto } from '../dto/daily-goal.dto';

@Injectable()
export class DailyGoalLogicService {
  constructor(
    private readonly dailyGoalDbService: DailyGoalDbService
  ){}
  
  async postGoal( createGoalDayDto: CreateDailyGoalDto, payload: TokenPayload): Promise<DailyGoalResponse>{
    await this.dailyGoalDbService.deactivateAllGoalsByUser(payload.id)
    createGoalDayDto.userId = payload.id;
    createGoalDayDto.endDate = new Date(createGoalDayDto.endDate);
    return dayGoalToResponse(await this.dailyGoalDbService.insert(createGoalDayDto));
  }

  async getGoal( payload: TokenPayload): Promise<DailyGoalResponse>{
    const goal = await this.dailyGoalDbService.findOneWhere( { user: { id: payload.id }, isActive: true }, { user: true } );
    if( !goal ) throw new NotFoundException('No tienes una meta establecida')
    return dayGoalToResponse( goal ) 
  }
}
