import { IsEnum, IsNotEmpty, IsNumber, IsOptional, IsString } from "class-validator";
import { ApiProperty, IntersectionType } from "@nestjs/swagger";
import { Pagination } from "src/_shared/shared/dto/pagination.dto";
import { isAllNullOrUndefined } from "src/_shared/shared/utils/is-all-object-null";
import { ForceType, MuscleGroup } from "../entities/exercise.entity";

export class ExerciseQuery {
  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  @IsNotEmpty()
  identifier?: string;

  @ApiProperty({
    description: 'Musculo objetivo',
    enum: MuscleGroup,
    required: false
  })
  @IsEnum(MuscleGroup)
  @IsOptional()
  muscleTarget?: MuscleGroup;



  @ApiProperty({
    description: 'Tipo de fuerza empleada',
    enum: ForceType,
    required: false
  })
  @IsEnum(ForceType)
  @IsOptional()
  forceType?: ForceType;

}

export class GetExerciseQueryDto extends IntersectionType(
  Pagination,
  ExerciseQuery,
) { }

export const extractSearchExercise = (original: GetExerciseQueryDto): ExerciseQuery | undefined => {
  const toReturn: ExerciseQuery = {
    identifier: original.identifier,
    forceType: original.forceType,
    muscleTarget: original.muscleTarget,
  }
  return !isAllNullOrUndefined(toReturn) ? toReturn : undefined;
} 