import { PartialType } from "@nestjs/swagger";

export class CreateDailyConsumedDto {
  calories?: number;
  protein?: number;
  carbohydrates?: number;
  sugar?: number;
  fat?: number;
  sodium?: number;
  waterLiters?: number;
  userId?: string;
}

export class UpdateDailyConsumedDto extends PartialType(CreateDailyConsumedDto) {}
