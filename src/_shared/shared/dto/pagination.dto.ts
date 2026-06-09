import { ApiProperty } from "@nestjs/swagger";
import { IsNumber, IsOptional, IsPositive, IsString, Max } from "class-validator";

export class Pagination {
    @ApiProperty({ default: 1, description: 'Página actual de la consulta', example: 1 })
    @IsOptional()
    @IsNumber()
    @IsPositive()
    page: number = 1;

    @ApiProperty({ default: 10, description: 'Cantidad de elementos por página', example: 10 })
    @IsOptional()
    @IsNumber()
    @IsPositive()
    @Max(50, { message: 'Pagination cannot exceed 50' })
    limit: number = 10;

    @ApiProperty({ required: false, description: 'Nombre de la columna por la que ordenar', })
    @IsOptional()
    @IsString()
    field?: string;

    @ApiProperty({ required: false, description: 'Dirección de ordenamiento' })
    @IsOptional()
    @IsString()
    order: 'ASC' | 'DESC' = 'DESC';
}