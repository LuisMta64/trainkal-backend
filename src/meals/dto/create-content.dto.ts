import { ApiHideProperty, ApiProperty } from "@nestjs/swagger";
import { IsNumber, IsOptional, IsString, IsUUID, Min } from "class-validator";
import { UnitOfMeasurement } from "src/aliments/entities/aliment.entity";

export class CreateMealContentAlimentDto {

    @ApiProperty({
      description: 'Cantidad de alimento en gramos',
      example: 150,
    })
    @IsNumber()
    @Min(1)
    quantity!: number;

    @ApiProperty({
      required: false,
      description: 'Id del alimento asociado a este contenido de comida',
      example: '550e8400-e29b-41d4-a716-446655440000 (opcional)',
    })
    @IsUUID()
    @IsOptional()
    alimentId!: string;

    @ApiHideProperty()
    @IsOptional()
    unit?: UnitOfMeasurement;

    @ApiProperty({
      required: false,
      description: 'Texto libre de nombre o descripción del alimento cuando no se suministra un alimentId',
      example: 'Pechuga de pollo a la plancha',
    })

    @ApiHideProperty()
    @IsUUID()
    @IsOptional()
    mealId?: string

    @ApiHideProperty()
    @IsOptional()
    calories?: number;

    @ApiHideProperty()
    @IsOptional()
    protein?: number;

    @ApiHideProperty()
    @IsOptional()
    carbohydrates?: number;

    @ApiHideProperty()
    @IsOptional()
    sugar?: number;

    @ApiHideProperty()
    @IsOptional()
    fat?: number;

    @ApiHideProperty()
    @IsOptional()
    sodium?: number;
}







export class CreateMealContentAiDto {

    @ApiProperty({
      description: 'Cantidad de alimento en gramos',
      example: 150,
    })
    @IsNumber()
    @Min(1)
    quantity!: number;

    @ApiProperty({
      required: false,
      description: 'Texto libre de nombre o descripción del alimento cuando no se suministra un alimentId',
      example: 'Pechuga de pollo a la plancha',
    })
    @ApiProperty()
    @IsString()
    @IsOptional()
    description!: string;


    @ApiHideProperty()
    @IsUUID()
    @IsOptional()
    mealId?: string

    @ApiProperty()
    @IsOptional()
    calories!: number;

    @ApiProperty()
    @IsOptional()
    protein!: number;

    @ApiProperty()
    @IsOptional()
    carbohydrates!: number;

    @ApiProperty()
    @IsOptional()
    sugar!: number;

    @ApiProperty()
    @IsOptional()
    fat!: number;

    @ApiProperty()
    @IsNumber()
    sodium!: number;
}