import { Module } from '@nestjs/common';
import { ExercisesController } from './exercises.controller';
import { ExercisesDbService } from './services/exercises-db.service';
import { ExercisesLogicService } from './services/exercises-logic.service';
import { TypeORMError } from 'typeorm';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Exercise } from './entities/exercise.entity';
import { SharedModule } from 'src/_shared/shared';
import { DatabaseModule } from 'src/_shared/database';
import { JwtTokenModule } from 'src/_shared/jwt-token';

@Module({
  imports:[
    TypeOrmModule.forFeature([ Exercise ]),
    SharedModule,
    DatabaseModule,
    JwtTokenModule
  ],
  controllers: [ExercisesController],
  providers: [ExercisesDbService, ExercisesLogicService],
})
export class ExercisesModule {}
