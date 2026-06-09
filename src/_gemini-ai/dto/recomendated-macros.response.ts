import { ApiProperty } from "@nestjs/swagger";

export class RecomendatedMacrosResponse {
    @ApiProperty()
    caloriesObjective!: number;
    
    @ApiProperty()
    sugarMaximumGrams!: number;
    
    @ApiProperty()
    carbohydratesGrams!: number;
    
    @ApiProperty()
    fatGrams!: number;
    
    @ApiProperty()
    proteinGrams!: number;
    
    @ApiProperty()
    sodiumGrams!: number;
    
    @ApiProperty()
    idealWeightKg!: number;
    
    @ApiProperty()
    weeksToReachTheGoal!: number;
    
    @ApiProperty()
    waterLiters!: number;
    
    @ApiProperty()
    maintenanceCalories!: number;
}