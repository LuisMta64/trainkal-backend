import { PartialType } from '@nestjs/swagger';
import { CreateMealAiDto, CreateMealAlimentDto } from './create-meal.dto';


export class UpdateMealDto extends PartialType(CreateMealAlimentDto) {}
export class UpdateMealAiDto extends PartialType(CreateMealAiDto) {}