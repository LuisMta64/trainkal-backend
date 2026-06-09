import { Module } from '@nestjs/common';
import { DailyGoalController } from './daily-goal.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DailyGoal } from './entities/daily-goal.entity';
import { SharedModule } from 'src/_shared/shared/shared.module';
import { DatabaseModule } from 'src/_shared/database';
import { JwtTokenModule } from 'src/_shared/jwt-token';
import { DailyGoalLogicService } from './services/daily-goal-logic.service';
import { DailyGoalDbService } from './services/daily-goal-db.service';

@Module({
  imports: [
    TypeOrmModule.forFeature( [ DailyGoal ] ),
    SharedModule,
    DatabaseModule,
    JwtTokenModule
  ],
  controllers: [DailyGoalController],
  providers: [DailyGoalLogicService, DailyGoalDbService],
})
export class DailyGoalModule {}
