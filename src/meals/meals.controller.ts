import { Body, Controller, Get, Param, Post, Query } from '@nestjs/common';
import { ApiBearerAuth, ApiCreatedResponse, ApiOkResponse } from '@nestjs/swagger';
import { MealsLogicService } from './services/meals-logic.service';
import { CreateMealAiDto, CreateMealAlimentDto } from './dto/create-meal.dto';
import type { TokenPayload } from 'src/_shared/jwt-token/interfaces/jwt-payload.interface';
import { CreateMealContentAlimentDto } from './dto/create-content.dto';
import { Pagination } from 'src/_shared/shared/dto/pagination.dto';
import { ResponseMealList } from './dto/meal.response';
import { ResponseMealContentList } from './dto/meal-content.response';
import { ApiDefaultErrorResponses } from 'src/_shared/shared/decorators/api.default-error.decorator';
import { Auth } from 'src/_shared/jwt-token/decorators/auth.decorator';
import { GetPayload } from 'src/_shared/jwt-token/decorators/get-user.decorator';

@ApiBearerAuth('access-token')
@ApiDefaultErrorResponses()
@Controller('meals')
export class MealsController {
  constructor(
    private readonly mealService: MealsLogicService
  ) { }

  @Get('today')
  @Auth()
  @ApiOkResponse({ type: ResponseMealList })
  async getToday(
    @GetPayload() payload: TokenPayload,
    @Query() pagination:Pagination
  ) {
    return await this.mealService.getMealsToday(payload, pagination);
  }

  @Get(':id/content')
  @Auth()
  @ApiOkResponse({ type: ResponseMealContentList })
  async getTodayContents(
    @GetPayload() payload: TokenPayload,
    @Query() pagination:Pagination,
    @Param('id') idMeal: string
  ) {
    return await this.mealService.getMealsContentById(idMeal, payload, pagination);
  }

  @Post('aliment')
  @Auth()
  @ApiCreatedResponse({ type: CreateMealAlimentDto })
  async post(
    @GetPayload() payload: TokenPayload,
    @Body() body: CreateMealAlimentDto
  ) {
    return await this.mealService.createMealFromAliment(payload, body);
  }
  

  @Post('ai')
  @Auth()
  @ApiCreatedResponse({ type: CreateMealAiDto })
  async postByAi(
    @GetPayload() payload: TokenPayload,
    @Body() body: CreateMealAiDto
  ) {
    return await this.mealService.createMealFromAi(payload, body);
  }

  

}
