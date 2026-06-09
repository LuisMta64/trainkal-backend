
import { ApiProperty, ApiPropertyOptional, PartialType } from '@nestjs/swagger';
import { 
    IsEnum, 
    IsNotEmpty, 
    IsOptional, 
    IsString, 
    IsUrl, 
    IsBoolean 
} from 'class-validator';
import { ForceType, MuscleGroup } from '../entities/exercise.entity';

export class CreateExerciseDto{
    
    @ApiProperty({
        description: 'Nombre único del ejercicio',
        example: 'Press de Banca',
    })
    @IsString()
    @IsNotEmpty()
    name!: string;

    @ApiPropertyOptional({
        description: 'Breve explicación de la técnica o detalles del ejercicio',
        example: 'Acuéstate en un banco plano, baja la barra al pecho y empuja hacia arriba.',
    })
    @IsString()
    @IsOptional()
    description?: string;

    @ApiProperty({
        description: 'Grupo muscular principal que trabaja el ejercicio',
        enum: MuscleGroup,
        example: MuscleGroup.CHEST,
    })
    @IsEnum(MuscleGroup)
    @IsNotEmpty()
    primaryMuscle?: MuscleGroup;

    @ApiProperty({
        description: 'Grupo muscular secundario involucrado',
        enum: MuscleGroup,
        example: MuscleGroup.TRICEPS,
    })
    @IsEnum(MuscleGroup)
    @IsOptional()
    secondaryMuscle?: MuscleGroup;

    @ApiPropertyOptional({
        description: 'Tipo de fuerza o patrón de movimiento mecánico',
        enum: ForceType,
        example: ForceType.PUSH,
    })
    @IsEnum(ForceType)
    forceType!: ForceType;

    @ApiPropertyOptional({
        description: 'URL de un video demostrativo de la ejecución (YouTube, Vimeo, etc.)',
        example: 'https://www.youtube.com/watch?v=vthMCtgVt0A',
    })
    @IsUrl()
    @IsOptional()
    videoUrl?: string;

    @ApiPropertyOptional({
        description: 'URL de una imagen explicativa o GIF animado',
        example: 'https://mi-bucket-s3.com/assets/bench-press.gif',
    })
    @IsUrl()
    @IsOptional()
    imageUrl?: string;

}

export class UpdateExerciseDto extends PartialType(CreateExerciseDto) {}
