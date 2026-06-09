import { ApiProperty, ApiPropertyOptional, PartialType } from "@nestjs/swagger";
import { IsEnum, IsNotEmpty, IsNumber, IsOptional, IsPositive, IsString, Min } from "class-validator";
import { CategoryAliment, UnitOfMeasurement } from "../entities/aliment.entity";

export class CreateAlimentDto {

    @ApiProperty({
        description: 'Nombre del alimento',
        example: 'Huevo',
    })
    @IsString()
    @IsNotEmpty()
    name!: string;

    @ApiPropertyOptional({
        description: 'Marca del alimento',
        example: 'San Juan',
    })
    @IsOptional()
    @IsString()
    brand?: string;

    @ApiProperty({
        description: 'Porción base del alimento',
        example: 30,
    })
    @IsNumber()
    @IsPositive()
    portion!: number;

    @ApiProperty({
        description: 'Calorías por porción',
        example: 155,
    })
    @IsNumber()
    @Min(0)
    calories!: number;

    @ApiProperty({
        description: 'Proteína (g)',
        example: 13,
    })
    @IsNumber()
    @Min(0)
    protein!: number;

    @ApiProperty({
        description: 'Carbohidratos (g)',
        example: 1.1,
    })
    @IsNumber()
    @Min(0)
    carbohydrates!: number;

    @ApiProperty({
        description: 'Azúcar (g)',
        example: 1.1,
    })
    @IsNumber()
    @Min(0)
    sugar!: number;

    @ApiProperty({
        description: 'Grasas (g)',
        example: 11,
    })
    @IsNumber()
    @Min(0)
    fat!: number;

    @ApiPropertyOptional({
        description: 'Fibra (g)',
        example: 0,
        default: 0,
    })

    @ApiPropertyOptional({
        description: 'Sodio (m)',
        example: 124,
        default: 0,
    })
    @IsOptional()
    @IsNumber()
    @Min(0)
    sodium!: number;

    @ApiProperty({
        description: 'Categoría del alimento',
        enum: CategoryAliment,
        example: CategoryAliment.PROTEIN,
    })
    @IsEnum(CategoryAliment)
    category!: CategoryAliment;





    @ApiProperty({
        description: 'Categoría del alimento',
        enum: UnitOfMeasurement,
        example: UnitOfMeasurement.GRAMOS,
    })
    @IsEnum(UnitOfMeasurement)
    unit!: UnitOfMeasurement;

    @ApiPropertyOptional({
        description: 'Código de barras',
        example: '7501000123456',
    })
    @IsOptional()
    @IsString()
    barcode?: string;
}




export class UpdateAlimentDto extends PartialType(CreateAlimentDto) {}