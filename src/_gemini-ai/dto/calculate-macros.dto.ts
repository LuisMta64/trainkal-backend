import { ApiHideProperty, ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsInt, IsNumber, IsPositive, IsUUID, IsNotEmpty, Min, IsOptional } from 'class-validator';
import { ExerciseType } from 'src/users/enums/excersice.enum';
import { GenderType } from 'src/users/enums/gender.enum';
import { GoalType } from 'src/users/enums/goal-type.enum';

export class CalculateMacrosDto {

    @ApiProperty({
        description: 'Peso del usuario en kilogramos',
        example: 75.5,
        minimum: 0,
    })
    @IsNumber({ maxDecimalPlaces: 2 })
    @Min(0)
    weightKgs!: number;

    @ApiProperty({
        description: 'Altura del usuario en metros',
        example: 1.75,
        minimum: 0,
    })
    @IsNumber({ maxDecimalPlaces: 2 })
    @Min(0)
    heightCm!: number;

    @ApiProperty({
        description: 'Género del usuario',
        enum: GenderType,
        example: GenderType.MEN,
    })
    @IsEnum(GenderType)
    gender!: GenderType;    

    @ApiProperty({
        description: 'Edad del usuario',
        example: 25,
        minimum: 0,
    })
    @IsInt()
    @Min(0)
    age!: number;

    @ApiProperty({
        description: 'Días que hace ejercicio a la semana',
        example: 4,
        minimum: 0,
    })
    @IsInt()
    @Min(0)
    exercisePerWeek!: number;

    @ApiProperty({
        description: 'Tipo de ejercicio principal',
        enum: ExerciseType,
        example: ExerciseType.STRENGTH,
    })
    @IsEnum(ExerciseType)
    exerciseType!: ExerciseType;

    @ApiProperty({
        description: 'Meta u objetivo del usuario',
        enum: GoalType,
        example: GoalType.RECOMPOSITION,
    })
    @IsEnum(GoalType)
    goalType!: GoalType;

    @ApiProperty({
        description: 'Descripcion mas profunda de la mera',
    })
    @IsOptional()
    goalDescription?: string | null;
}