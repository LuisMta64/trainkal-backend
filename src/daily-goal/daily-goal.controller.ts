import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { ApiBearerAuth, ApiCreatedResponse, ApiOkResponse } from '@nestjs/swagger';
import type { TokenPayload } from 'src/_shared/jwt-token/interfaces/jwt-payload.interface';
import { ApiDefaultErrorResponses } from 'src/_shared/shared/decorators/api.default-error.decorator';
import { Auth } from 'src/_shared/jwt-token/decorators/auth.decorator';
import { GetPayload } from 'src/_shared/jwt-token/decorators/get-user.decorator';
import { DailyGoalLogicService } from './services/daily-goal-logic.service';
import { DailyGoalResponse } from './dto/daily-goal.response';
import { CreateDailyGoalDto } from './dto/daily-goal.dto';

@ApiBearerAuth('access-token')
@ApiDefaultErrorResponses()
@Controller('daily-goal')
export class DailyGoalController {
  constructor(private readonly dailyGoalLogicService: DailyGoalLogicService) {}


  @ApiCreatedResponse({ type: DailyGoalResponse })
  @Post('mine')
  @Auth()
  create(
    @Body() createGoalDayDto: CreateDailyGoalDto,
    @GetPayload() payload: TokenPayload
  ) {
    return this.dailyGoalLogicService.postGoal( createGoalDayDto, payload )
  }

  @ApiOkResponse({ type: DailyGoalResponse })
  @Get('mine')
  @Auth()
  async findMine( @GetPayload() payload: TokenPayload ) {
    return await this.dailyGoalLogicService.getGoal( payload )
  }



  // @ApiOkResponse({ type: DailyGoalResponse })
  // @Get('mine/history')
  // @Auth()
  // async findMineHistory( @GetPayload() payload: TokenPayload ) {
  //   return await this.dailyGoalLogicService.getGoal( payload )
  // }

}
