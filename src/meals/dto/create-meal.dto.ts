import { ApiHideProperty, ApiProperty } from '@nestjs/swagger';
import {
  IsArray,
  IsEnum,
  IsOptional,
  ValidateNested
} from 'class-validator';
import { TypeMeal } from '../enum/type-meal.enum';
import { Type } from 'class-transformer';
import { CreateMealContentAiDto, CreateMealContentAlimentDto } from './create-content.dto';


export class CreateMealAlimentDto {
  @ApiProperty({
    enum: TypeMeal,
    example: TypeMeal.BREAKFAST,
    description: 'Tipo de comida (desayuno, comida, cena, snack, snack2, otro)',
  })
  @IsEnum(TypeMeal)
  type!: TypeMeal;

  @ApiProperty({
    type: [CreateMealContentAlimentDto],
    required: false,
    description: 'Elementos que componen la comida con cantidades y referencia de alimento',
  })
  @IsArray()
  @IsOptional()
  @ValidateNested({ each: true })
  @Type(() => CreateMealContentAlimentDto)
  mealContent?: CreateMealContentAlimentDto[];
  
  
  @ApiHideProperty()
  @IsOptional()
  userId?: string;
}




export class CreateMealAiDto {
  @ApiProperty({
    enum: TypeMeal,
    example: TypeMeal.BREAKFAST,
    description: 'Tipo de comida (desayuno, comida, cena, snack, snack2, otro)',
  })
  @IsEnum(TypeMeal)
  type!: TypeMeal;

  @ApiProperty({
    type: [CreateMealContentAiDto],
    required: false,
    description: 'Elementos que componen la comida con cantidades y referencia de alimento',
  })
  @IsArray()
  @IsOptional()
  @ValidateNested({ each: true })
  @Type(() => CreateMealContentAiDto)
  mealContent?: CreateMealContentAiDto[];
  
  
  @ApiHideProperty()
  @IsOptional()
  userId?: string;
}
