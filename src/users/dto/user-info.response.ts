import { ApiHideProperty, ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsInt, IsNumber, IsPositive, IsUUID, IsNotEmpty, Min, IsOptional } from 'class-validator';
import { GenderType } from '../enums/gender.enum';
import { ExerciseType } from '../enums/excersice.enum';
import { GoalType } from '../enums/goal-type.enum';
import { UserInfo } from '../entities/user-info.entity';

export class UserInfoResponse {

    @ApiProperty({
        description: 'ID del registro diario',
        example: 'f47ac10b-58cc-4372-a567-0e02b2c3d479',
    })
    id!: string;

    
    @ApiProperty({
        description: 'Peso del usuario en kilogramos',
        example: 75.5,
        minimum: 0,
    })
    weightKgs!: number;

    @ApiProperty({
        description: 'Altura del usuario en metros',
        example: 1.75,
        minimum: 0,
    })
    heightCm!: number;

    @ApiProperty({
        description: 'Género del usuario',
        enum: GenderType,
        example: GenderType.MEN,
    })
    gender!: GenderType;

    @ApiProperty({
        description: 'Edad del usuario',
        example: 25,
        minimum: 0,
    })
    age!: number;

    @ApiProperty({
        description: 'Días que hace ejercicio a la semana',
        example: 4,
        minimum: 0,
    })
    exercisePerWeek!: number;

    @ApiProperty({
        description: 'Tipo de ejercicio principal',
        enum: ExerciseType,
        example: ExerciseType.STRENGTH,
    })
    exerciseType!: ExerciseType;

    @ApiProperty({
        description: 'Meta u objetivo del usuario',
        enum: GoalType,
        example: GoalType.RECOMPOSITION,
    })
    goalType!: GoalType;

    @ApiProperty({
        description: 'ID del usuario',
        example: 'f47ac10b-58cc-4372-a567-0e02b2c3d479',
    })
    userId!: string;

    @ApiProperty({
        description: 'nombre del usuari',
        example: 'JhonDoe',
    })
    userName!: string;
}





export const userInfoToResponse = (
  info: UserInfo
): UserInfoResponse => ({
  id: info.id,
  age: Number(info.age),
  gender: info.gender,
  exercisePerWeek: Number(info.exercisePerWeek),
  exerciseType: info.exerciseType,
  goalType: info.goalType,
  heightCm: Number(info.heightCm),
  userId: info.user.id,
  userName: info.user.name,
  weightKgs: Number(info.weightKgs)
});
