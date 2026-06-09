import { ApiProperty } from '@nestjs/swagger';
import { Meal } from '../entities/meal.entity';
import { BaseResponse } from 'src/_shared/shared/dto/base.response';
import { TypeMeal } from '../enum/type-meal.enum';
import { MealContent } from '../entities/meal-content.entity';
import { UnitOfMeasurement } from 'src/aliments/entities/aliment.entity';

export class MealContentResponse {
  @ApiProperty({
    description: 'Identificador único del elemento de la comida',
    example: '550e8400-e29b-41d4-a716-446655440000',
  })
  id!: string;

  @ApiProperty({
    description: 'Cantidad del alimento en gramos',
    example: 150,
  })
  quantity!: number;

  @ApiProperty({
      description: 'Unidad de medida de la porción',
      enum: UnitOfMeasurement,
      example: UnitOfMeasurement.GRAMOS,
    })
    unit!: UnitOfMeasurement;
  

  @ApiProperty({
    required: false,
    description: 'Identificador del alimento relacionado',
    example: '550e8400-e29b-41d4-a716-446655440000',
  })
  alimentId?: string;

  @ApiProperty({
    required: false,
    description: 'Nombre del alimento relacionado',
    example: 'Pechuga de pollo',
  })
  alimentName?: string;


  @ApiProperty({
    required: false,
    description: 'Descripcion del alimento',
    example: 'Pechuga de pollo',
  })
  description?: string;

  @ApiProperty({
    description: 'Calorías del contenido de la comida',
    example: 210,
  })
  calories!: number;

  @ApiProperty({
    description: 'Proteínas en gramos del contenido',
    example: 32,
  })
  protein!: number;

  @ApiProperty({
    description: 'Carbohidratos en gramos del contenido',
    example: 0,
  })
  carbohydrates!: number;

  @ApiProperty({
    description: 'Azúcares en gramos del contenido',
    example: 0,
  })
  sugar!: number;

  @ApiProperty({
    description: 'Grasas en gramos del contenido',
    example: 5,
  })
  fat!: number;

  @ApiProperty({
    description: 'Sodio en miligramos del contenido',
    example: 80,
  })
  sodium!: number;
}

export class ResponseMealContentList extends BaseResponse<MealContentResponse[]> {

  @ApiProperty({ type: [MealContentResponse] })
  declare data: MealContentResponse[];

  @ApiProperty()
  declare total: number;
}


export const mealContentToResponse = (mealContent: MealContent): MealContentResponse => ({
  id: mealContent.id,
  calories: mealContent.calories,
  unit: mealContent.unit,
  protein: mealContent.protein,
  carbohydrates: mealContent.carbohydrates,
  sugar: mealContent.sugar,
  fat: mealContent.fat,
  sodium: mealContent.sodium,
  alimentId: mealContent?.aliment?.id,
  alimentName: mealContent?.aliment?.name ,
  description: mealContent.description ,
  quantity: mealContent.quantity,
});