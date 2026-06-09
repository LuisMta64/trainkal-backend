import { Controller, Get, Post, Body, Patch, Param, Delete, Query } from '@nestjs/common';
import { ApiBearerAuth, ApiOkResponse } from '@nestjs/swagger';
import { extractPagination } from 'src/_shared/database/helpers/extract-pagination';
import { extractSearchUsers } from 'src/users/dto/user.query';
import { GetDailyQueryDto, SearchDailyDto } from './dto/daily.consumed.search';
import type { TokenPayload } from 'src/_shared/jwt-token/interfaces/jwt-payload.interface';
import { ApiDefaultErrorResponses } from 'src/_shared/shared/decorators/api.default-error.decorator';
import { Auth } from 'src/_shared/jwt-token/decorators/auth.decorator';
import { GetPayload } from 'src/_shared/jwt-token/decorators/get-user.decorator';
import { DailyConsumedLogicService } from './services/daily-consumed-logic.service';
import { DailyConsumedResponse, ResponseDailyConsumedList } from './dto/daily-consumed.response';
import { AddWaterConsumedDto } from './dto/add-water-consumed.dto';


@ApiBearerAuth('access-token')
@ApiDefaultErrorResponses()
@Controller('daily-consumed')
export class DailyConsumedController {
  constructor(
    private readonly dailyNutritionService: DailyConsumedLogicService
  ) { }


  @ApiOkResponse({ type: ResponseDailyConsumedList })
  @Auth()
  @Get()
  async getDailys(
    @Query() searchDailyDto: GetDailyQueryDto,
    @GetPayload() payload: TokenPayload
  ) {
    const pagination = extractPagination(searchDailyDto)
    const search = extractSearchUsers(searchDailyDto)
    return this.dailyNutritionService.getDailyNutrition(payload, pagination, search)
  }


  @ApiOkResponse({ type: DailyConsumedResponse })
  @Auth()
  @Get('today')
  async getDailyToday(
    @GetPayload() payload: TokenPayload
  ) {
    return this.dailyNutritionService.getDailyNutritionToday(payload)
  }


  @ApiOkResponse({ type: DailyConsumedResponse })
  @Auth()
  @Patch('today/sumWater')
  async sumWater(
    @GetPayload() payload: TokenPayload,
    @Body() consumenWater: AddWaterConsumedDto
  ) {
    return this.dailyNutritionService.sumWaterTodayMine(payload, consumenWater)
  }
}
