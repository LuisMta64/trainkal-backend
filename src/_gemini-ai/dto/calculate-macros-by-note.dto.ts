import { ApiProperty } from "@nestjs/swagger";
import { Type } from "class-transformer";
import { IsBoolean, IsInt, IsNumber, IsPositive, IsString, Max, Min, MinLength } from "class-validator";

export class CalculateMacrosByAlimentDto {
  @ApiProperty({ example: 'Nota', description: 'Menciona cuanto comiste' })
  @IsString()
  @MinLength(5)
  eated!: string;
}