import { ApiProperty } from "@nestjs/swagger";

export class CalculatedEatedAiResponse {

    @ApiProperty()
    quantityGrams!: number;
    
    @ApiProperty()
    description!: string;
    
    @ApiProperty()
    calories!: number;
    
    @ApiProperty()
    protein!: number;
    
    @ApiProperty()
    carbohydrates!: number;
    
    @ApiProperty()
    sugar!: number;
    
    @ApiProperty()
    fat!: number;
    
    @ApiProperty()
    sodium!: number;
}
