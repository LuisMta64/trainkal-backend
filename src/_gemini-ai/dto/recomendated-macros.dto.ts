import { ApiProperty } from "@nestjs/swagger";

export class RecomendatedMacrosDto {
    caloriesObjective!: number;
    sugarMaximumGrams!: number;
    carbohydratesGrams!: number;
    fatGrams!: number;
    proteinGrams!: number;
    sodiumGrams!: number;
    idealWeightKg!: number;
    weeksToReachTheGoal!: number;
    waterLiters!: number;
    maintenanceCalories!: number;
    userId?: string;
}