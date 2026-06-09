import { ApiProperty } from '@nestjs/swagger';
import { BaseResponse } from 'src/_shared/shared/dto/base.response';
import { DailyConsumed } from '../entities/daily-consumed.entity';

export class DailyConsumedResponse {
  @ApiProperty({
    description: 'ID del registro diario',
    example: 'f47ac10b-58cc-4372-a567-0e02b2c3d479',
  })
  id!: string;

  @ApiProperty({
    description: 'Fecha del registro (YYYY-MM-DD)',
    example: '2026-02-08',
  })
  date!: Date;

  @ApiProperty({
    description: 'Calorías totales del día',
    example: 2150,
  })
  calories!: number;

  @ApiProperty({
    description: 'Proteína total (g)',
    example: 150,
  })
  protein!: number;

  @ApiProperty({
    description: 'Carbohidratos totales (g)',
    example: 220,
  })
  carbohydrates!: number;

  @ApiProperty({
    description: 'Azúcar total (g)',
    example: 45,
  })
  sugar!: number;

  @ApiProperty({
    description: 'Grasas totales (g)',
    example: 70,
  })
  fat!: number;


  @ApiProperty({
    description: 'Grasas totales (g)',
    example: 70,
  })
  sodium!: number;
  
  @ApiProperty({
    description: 'Litros de agua (l)',
    example: 70,
  })
  waterLiters!: number;



  @ApiProperty({
    description: 'ID del usuario',
    example: 'f47ac10b-58cc-4372-a567-0e02b2c3d479',
  })
  userId!: string;
}



export class ResponseDailyConsumedList  extends BaseResponse<DailyConsumedResponse[]> {

  @ApiProperty({ type: [DailyConsumedResponse] })
  declare data: DailyConsumedResponse[];

  @ApiProperty()
  declare total: number;
}

export const dailyConsumedToResponse = (
  daily: DailyConsumed
): DailyConsumedResponse => ({
  id: daily.id,
  date: daily.date,
  calories: Number(daily.calories),
  protein: Number(daily.protein),
  carbohydrates: Number(daily.carbohydrates),
  sugar: Number(daily.sugar),
  fat: Number(daily.fat),
  sodium: Number(daily.sodium),
  userId: daily.user.id,
  waterLiters: Number(daily.waterLiters)
});
