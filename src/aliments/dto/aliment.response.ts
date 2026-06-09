import { ApiProperty } from '@nestjs/swagger';
import { BaseResponse } from 'src/_shared/shared/dto/base.response';
import { Aliment, CategoryAliment, UnitOfMeasurement } from '../entities/aliment.entity';

export class AlimentResponse {
  @ApiProperty({
    description: 'ID del alimento',
    example: 'f47ac10b-58cc-4372-a567-0e02b2c3d479',
  })
  id!: string;

  @ApiProperty({
    description: 'Nombre del alimento',
    example: 'Huevo',
  })
  name!: string;

  @ApiProperty({
    description: 'Marca del alimento',
    example: 'San Juan',
    nullable: true,
  })
  brand?: string;

  @ApiProperty({
    description: 'Porción base del alimento',
    example: 30,
  })
  portion!: number;

  @ApiProperty({
    description: 'Unidad de medida de la porción',
    enum: UnitOfMeasurement,
    example: UnitOfMeasurement.GRAMOS,
  })
  unit!: UnitOfMeasurement;

  @ApiProperty({
    description: 'Calorías por porción',
    example: 155,
  })
  calories!: number;

  @ApiProperty({
    description: 'Proteína (g)',
    example: 13,
  })
  protein!: number;

  @ApiProperty({
    description: 'Carbohidratos (g)',
    example: 1.1,
  })
  carbohydrates!: number;

  @ApiProperty({
    description: 'Azúcar (g)',
    example: 1.1,
  })
  sugar!: number;

  @ApiProperty({
    description: 'Grasas (g)',
    example: 11,
  })
  fat!: number;


  @ApiProperty({
    description: 'Sodio (mg)',
    example: 124,
  })
  sodium!: number;

  @ApiProperty({
    description: 'Categoría del alimento',
    enum: CategoryAliment,
    example: CategoryAliment.PROTEIN,
  })
  category!: CategoryAliment;

  @ApiProperty({
    description: 'Código de barras',
    example: '7501000123456',
    nullable: true,
  })
  barcode?: string;

  @ApiProperty({
    description: 'Fecha de creación',
    example: new Date(),
  })
  createdAt!: Date;
}

export class ResponseAlimentList extends BaseResponse<AlimentResponse[]> {
  @ApiProperty({ type: [AlimentResponse] })
  declare data: AlimentResponse[];
  @ApiProperty()
  declare total: number;
}

export const alimentToResponse = (aliment: Aliment): AlimentResponse => ({
  id: aliment.id,
  name: aliment.name,
  brand: aliment.brand,
  portion: aliment.portion,
  unit: aliment.unit,
  calories: aliment.calories,
  protein: aliment.protein,
  carbohydrates: aliment.carbohydrates,
  sugar: aliment.sugar,
  fat: aliment.fat,
  sodium: aliment.sodium,
  category: aliment.category,
  barcode: aliment.barcode,
  createdAt: aliment.createdAt,
});