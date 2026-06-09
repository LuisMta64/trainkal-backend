import { Controller, Get, Post, Body, Patch, Param, Delete, Query } from '@nestjs/common';
import { ApiBearerAuth, ApiOkResponse } from '@nestjs/swagger';
import * as jwtToken from 'src/_shared/jwt-token';
import { StreakResponse } from 'src/users/dto/streak.response';
import { ExercisesLogicService } from './services/exercises-logic.service';
import { ExerciseResponse, ResponseExerciseList } from './dto/exercise.response';
import { CreateExerciseDto } from './dto/exercise.dto';
import { extractSearchExercise, GetExerciseQueryDto } from './dto/exercise.query';
import { extractPagination } from 'src/_shared/database';

@ApiBearerAuth('access-token')
@jwtToken.ApiDefaultErrorResponses()
@Controller('exercises')
export class ExercisesController {

  constructor(
    private readonly exerciseLogicService: ExercisesLogicService
  ) { }



  @Get()
  @jwtToken.Auth()
  @ApiOkResponse({ type: ResponseExerciseList })
  async get(
    @Query() getExerciseQueryDto: GetExerciseQueryDto
  ) {
    const pagination = extractPagination(getExerciseQueryDto)
    const search = extractSearchExercise(getExerciseQueryDto)
    return await this.exerciseLogicService.getExercises(pagination, search);
  }


  @ApiOkResponse({ type: ExerciseResponse })
  @jwtToken.Auth()
  @Post('')
  async post(
    @Body() dto: CreateExerciseDto
  ) {
    return this.exerciseLogicService.insertExercise(dto)
  }

  @ApiOkResponse({ type: ExerciseResponse })
  @jwtToken.Auth()
  @Post('many')
  async many(
    @Body() dto: CreateExerciseDto[]
  ) {
    return this.exerciseLogicService.insertExercisesMany(dto)
  }

}
