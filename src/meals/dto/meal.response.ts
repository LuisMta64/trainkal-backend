import { ApiProperty } from '@nestjs/swagger';
import { Meal } from '../entities/meal.entity';
import { BaseResponse } from 'src/_shared/shared/dto/base.response';
import { TypeMeal } from '../enum/type-meal.enum';

export class MealResponse {
  @ApiProperty({
    description: 'Identificador único de la comida',
    example: '550e8400-e29b-41d4-a716-446655440000',
  })
  id!: string;

  @ApiProperty({
    description: 'Tipo de comida registrada',
    example: TypeMeal.BREAKFAST,
  })
  type!: TypeMeal;

  @ApiProperty({
    description: 'Fecha y hora de creación de la comida',
    example: '2026-05-29T10:05:00.000Z',
  })
  createdAt!: Date;

  @ApiProperty({
    description: 'Calorías totales de la comida',
    example: 520,
  })
  calories!: number;

  @ApiProperty({
    description: 'Carbohidratos totales en gramos',
    example: 58,
  })
  carbohydrates!: number;
  
  @ApiProperty({
    description: 'Azúcares totales en gramos',
    example: 12,
  })
  sugar!: number;
  
  @ApiProperty({
    description: 'Proteínas totales en gramos',
    example: 35,
  })
  protein!: number;
  
  @ApiProperty({
    description: 'Grasas totales en gramos',
    example: 18,
  })
  fat!: number;

  @ApiProperty({
    description: 'Sodio total en miligramos',
    example: 450,
  })
  sodium!: number;
}

export class ResponseMealList extends BaseResponse<MealResponse[]> {

  @ApiProperty({ type: [MealResponse] })
  declare data: MealResponse[];

  @ApiProperty()
  declare total: number;
}


export const mealToResponse = (meal: Meal): MealResponse => ({
  id: meal.id,
  type: meal.type,
  calories: meal.calories,
  protein: meal.protein,
  carbohydrates: meal.carbohydrates,
  sugar: meal.sugar,
  fat: meal.fat,
  sodium: meal.sodium,
  createdAt: meal.createdAt,
});