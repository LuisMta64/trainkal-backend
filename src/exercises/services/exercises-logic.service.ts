import { Injectable } from '@nestjs/common';
import { ExercisesDbService } from './exercises-db.service';
import { CreateExerciseDto } from '../dto/exercise.dto';
import { ExerciseQuery } from '../dto/exercise.query';
import { Pagination } from 'src/_shared/shared';

@Injectable()
export class ExercisesLogicService {
  constructor(
    private readonly exercisesDbService: ExercisesDbService
  ) { }


  async insertExercise(createExcerciseDto: CreateExerciseDto) {
    const exercise = await this.exercisesDbService.insert(createExcerciseDto)
    return exercise
  }

  async insertExercisesMany(createExcerciseDto: CreateExerciseDto[]) {
    const exercise = await this.exercisesDbService.insertMany(createExcerciseDto)
    return exercise
  }



  async getExercises(pagination: Pagination, searchBy?: ExerciseQuery) {
    if (searchBy) {
      const { data, total } = await this.exercisesDbService.getByQueryParams(searchBy, pagination)
      return { data, total }
    }
    const { data, total } = await this.exercisesDbService.findWhere({}, pagination,);
    return { data, total }
  }
}
