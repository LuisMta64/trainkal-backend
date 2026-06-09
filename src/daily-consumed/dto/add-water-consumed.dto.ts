import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { IsEnum, IsNotEmpty, IsNumber, IsOptional, IsPositive, IsString, Min } from "class-validator";


export class AddWaterConsumedDto {

    @ApiProperty({
        description: 'Litros de agua a añadir',
        example: 1.2,
    })
    @IsNumber()
    @IsNotEmpty()
    waterLiters!: number;

}