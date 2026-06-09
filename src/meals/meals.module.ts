import { Module } from '@nestjs/common';
import { MealsController } from './meals.controller';
import { MealsDbService } from './services/meals-db.service';
import { MealsLogicService } from './services/meals-logic.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Meal } from './entities/meal.entity';
import { SharedModule } from 'src/_shared/shared/shared.module';
import { MealContent } from './entities/meal-content.entity';
import { MealsContentDbService } from './services/meals-content-db.service';
import { DatabaseModule } from 'src/_shared/database';
import { JwtTokenModule } from 'src/_shared/jwt-token';
import { AlimentsModule } from 'src/aliments/aliments.module';
import { DailyConsumedModule } from 'src/daily-consumed/daily-consumed.module';
import { UsersModule } from 'src/users/users.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([ Meal, MealContent ]),
    SharedModule,
    DatabaseModule,
    JwtTokenModule,
    AlimentsModule,
    DailyConsumedModule,
    UsersModule
  ],
  controllers: [MealsController],
  providers: [MealsLogicService, MealsDbService, MealsContentDbService],
})
export class MealsModule {}
