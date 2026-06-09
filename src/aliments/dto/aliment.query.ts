import { IsEnum, IsNotEmpty, IsNumber, IsOptional, IsString } from "class-validator";
import { ApiProperty, IntersectionType } from "@nestjs/swagger";
import { Pagination } from "src/_shared/shared/dto/pagination.dto";
import { isAllNullOrUndefined } from "src/_shared/shared/utils/is-all-object-null";
import { CategoryAliment } from "../entities/aliment.entity";

export class SearchAlimentDto {
  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  @IsNotEmpty()
  identifier?: string;

  @ApiProperty({
    description: 'Categoría del alimento',
    enum: CategoryAliment,
    example: CategoryAliment.PROTEIN,
    required: false
  })
  @IsEnum(CategoryAliment)
  @IsOptional()
  category?: CategoryAliment;

}

export class GetAlimentQueryDto extends IntersectionType(
  Pagination,
  SearchAlimentDto,
) { }

export const extractSearchAliments = (original: GetAlimentQueryDto): SearchAlimentDto | undefined => {
  const toReturn: SearchAlimentDto = {
    identifier: original.identifier,
    category: original.category
  }
  return !isAllNullOrUndefined(toReturn) ? toReturn : undefined;
} 