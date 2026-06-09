import { IsDate, IsDateString, IsEnum, IsNotEmpty, IsNumber, IsOptional, IsString } from "class-validator";
import { ApiProperty, IntersectionType } from "@nestjs/swagger";
import { Pagination } from "src/_shared/shared/dto/pagination.dto";
import { isAllNullOrUndefined } from "src/_shared/shared/utils/is-all-object-null";
import { TypeMeal } from "../enum/type-meal.enum";
// import { TypeMeal } from "../entities/meal.entity";

export class SearchMealDto {
  @ApiProperty({
    required: false,
    description: 'Fecha para filtrar comidas en formato ISO 8601',
    example: '2026-05-29',
  })
  @IsOptional()
  @IsDateString()
  @IsNotEmpty()
  date?: string;


  @ApiProperty({
    description: 'Categoría de la comida',
    enum: TypeMeal,
    example: TypeMeal.LUNCH,
    required: false,
  })
  @IsEnum(TypeMeal)
  @IsOptional()
  category?: TypeMeal;

}

export class GetMealQueryDto extends IntersectionType(
  Pagination,
  SearchMealDto,
) { }

export const extractSearchMeal = (original: GetMealQueryDto): SearchMealDto | undefined => {
  const toReturn: SearchMealDto = {
    category: original.category,
    date: original.date
  }
  return !isAllNullOrUndefined(toReturn) ? toReturn : undefined;
} 