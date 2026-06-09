import { IsDate, IsDateString, IsEnum, IsNotEmpty, IsNumber, IsOptional, IsString } from "class-validator";
import { ApiProperty, IntersectionType } from "@nestjs/swagger";
import { Pagination } from "src/_shared/shared/dto/pagination.dto";
import { isAllNullOrUndefined } from "src/_shared/shared/utils/is-all-object-null";

export class SearchDailyDto {
  // @ApiProperty({ required: false })
  // @IsOptional()
  // @IsDateString()
  // @IsNotEmpty()
  // date?: string;


  // @ApiProperty({
  //   description: 'Categoría de la comida ',
  //   enum: TypeMeal,
  //   example: TypeMeal.LUNCH,
  //   required: false
  // })
  // @IsEnum(TypeMeal)
  // @IsOptional()
  // category?: TypeMeal;

}

export class GetDailyQueryDto extends IntersectionType(
  Pagination,
  SearchDailyDto,
) { }

export const extractSearchDaily = (original: GetDailyQueryDto): SearchDailyDto | undefined => {
  const toReturn: SearchDailyDto = {
  }
  return !isAllNullOrUndefined(toReturn) ? toReturn : undefined;
} 