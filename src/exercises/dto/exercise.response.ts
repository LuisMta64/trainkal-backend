import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Exercise, ForceType, MuscleGroup } from '../entities/exercise.entity';
import { BaseResponse } from 'src/_shared/shared';

export class ExerciseResponse {

    @ApiProperty({
        description: 'Identificador único del ejercicio (UUID v4)',
        example: 'a3b8c2d1-e4f5-6a7b-8c9d-0e1f2a3b4c5d',
    })
    id!: string;

    @ApiProperty({
        description: 'Nombre único del ejercicio',
        example: 'Press de Banca',
    })
    name!: string;

    @ApiPropertyOptional({
        description: 'Explicación de la técnica o detalles del ejercicio',
        example: 'Acuéstate en un banco plano, baja la barra al pecho y empuja hacia arriba.',
    })
    description?: string;

    @ApiProperty({
        description: 'Grupo muscular principal',
        enum: MuscleGroup,
        example: MuscleGroup.CHEST,
    })
    primaryMuscle!: MuscleGroup;

    @ApiPropertyOptional({
        description: 'Grupo muscular secundario involucrado (puede ser nulo)',
        enum: MuscleGroup,
        example: MuscleGroup.TRICEPS,
    })
    secondaryMuscle?: MuscleGroup;

    @ApiProperty({
        description: 'Tipo de fuerza o patrón de movimiento',
        enum: ForceType,
        example: ForceType.PUSH,
    })
    forceType!: ForceType;

    @ApiPropertyOptional({
        description: 'URL del video demostrativo',
        example: 'https://www.youtube.com/watch?v=vthMCtgVt0A',
    })
    videoUrl?: string;

    @ApiPropertyOptional({
        description: 'URL de la imagen explicativa o GIF',
        example: 'https://mi-bucket-s3.com/assets/bench-press.gif',
    })
    imageUrl?: string;

    @ApiProperty({
        description: 'Indica si el ejercicio está activo en el sistema',
        example: true,
    })
    isActive!: boolean;

    @ApiProperty({
        description: 'Fecha y hora de creación del registro',
        example: '2026-06-04T16:00:00.000Z',
    })
    createdAt!: Date;
}



export class ResponseExerciseList extends BaseResponse<ExerciseResponse[]> {
  @ApiProperty({ type: [ExerciseResponse], description: 'Lista de usuarios devuelta en la consulta' })
  declare data: ExerciseResponse[];

  @ApiProperty({ description: 'Cantidad total de elementos disponibles' })
  declare total: number;
}

export const exerciseToResponse = (user: Exercise): ExerciseResponse => ({
  id: user.id,
  name: user.name,
  createdAt: user.createdAt,
  forceType: user.forceType,
  isActive: user.isActive,
  primaryMuscle: user.primaryMuscle,
  secondaryMuscle: user.secondaryMuscle,
  description: user.description,
  imageUrl: user.imageUrl,
  videoUrl: user.videoUrl
})