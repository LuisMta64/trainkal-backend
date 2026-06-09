import { ApiProperty } from '@nestjs/swagger';
import { BaseResponse } from 'src/_shared/shared/dto/base.response';
import { DailyGoal } from '../entities/daily-goal.entity';

export class DailyGoalResponse {
  @ApiProperty({
    description: 'ID del objetivo diario',
    example: 'f47ac10b-58cc-4372-a567-0e02b2c3d479',
  })
  id!: string;

  @ApiProperty({ example: 2200 })
  calories!: number;

  @ApiProperty({ example: 150 })
  protein!: number;

  @ApiProperty({ example: 250 })
  carbohydrates!: number;

  @ApiProperty({ example: 40 })
  sugar!: number;

  @ApiProperty({ example: 70 })
  fat!: number;

  @ApiProperty({ example: 70 })
  sodium!: number;


  @ApiProperty({
    example: 3,
  })
  waterLiters!: number;

  @ApiProperty({
    description: 'Fecha final del objetivo',
    example: new Date(),
  })
  endDate!: Date;

  @ApiProperty({
    description: 'Fecha de creación',
    example: new Date(),
  })
  createdAt!: Date;

  @ApiProperty({
    description: 'Está activo',
    example: true,
  })
  isActive!: boolean;

  

}

export class ResponseDayGoalList extends BaseResponse<DailyGoalResponse[]> {
  @ApiProperty({ type: [DailyGoalResponse] })
  declare data: DailyGoalResponse[];

  @ApiProperty()
  declare total: number;
}


export const dayGoalToResponse = (dailyGoal: DailyGoal): DailyGoalResponse => ({
  id: dailyGoal.id,
  calories: dailyGoal.calories,
  protein: dailyGoal.protein,
  carbohydrates: dailyGoal.carbohydrates,
  sugar: dailyGoal.sugar,
  fat: dailyGoal.fat,
  sodium: dailyGoal.sodium,
  endDate: dailyGoal.endDate,
  createdAt: dailyGoal.createdAt,
  isActive: dailyGoal.isActive,
  waterLiters: dailyGoal.waterLiters
});
