import { ApiHideProperty, ApiProperty, PartialType } from '@nestjs/swagger';
import { IsNumber, IsDateString, IsOptional } from 'class-validator';

export class CreateDailyGoalDto {
  @ApiProperty({
    description: 'Calorías objetivo del día',
    example: 2200,
  })
  @IsNumber()
  calories!: number;

  @ApiProperty({
    description: 'Proteína objetivo (g)',
    example: 150,
  })
  @IsNumber()
  protein!: number;

  @ApiProperty({
    description: 'Carbohidratos objetivo (g)',
    example: 250,
  })
  @IsNumber()
  carbohydrates!: number;

  @ApiProperty({
    description: 'Azúcar objetivo (g)',
    example: 40,
  })
  @IsNumber()
  sugar!: number;

  @ApiProperty({
    description: 'Grasa objetivo (g)',
    example: 70,
  })
  @IsNumber()
  fat!: number;
  
  @ApiProperty({
    description: 'Sodio objetivo (g)',
    example: 70,
  })
  @IsNumber()
  sodium!: number;


  @ApiProperty({
    description: 'Litros de agua objetivo (l)',
    example: 3,
  })
  @IsNumber()
  waterLiters!: number;

  @ApiProperty({
    description: 'Fecha final del objetivo (YYYY-MM-DD)',
    example: '2026-02-28',
  })
  @IsDateString()
  
  endDate!: string | Date;



  @ApiHideProperty()
  @IsOptional()
  userId?: string;
}



export class UpdateDailyGoalDto extends PartialType(CreateDailyGoalDto) {}