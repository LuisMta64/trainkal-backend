import { Column, CreateDateColumn, Entity, OneToMany, PrimaryColumn } from "typeorm";
import { v4 as uuid } from 'uuid';

export enum MuscleGroup {
    CHEST = "CHEST",
    BACK = "BACK",
    SHOULDERS = "SHOULDERS",
    BICEPS = "BICEPS",
    TRICEPS = "TRICEPS",
    FOREARMS = "FOREARMS",
    ABS = "ABS",
    OBLIQUES = "OBLIQUES",
    GLUTES = "GLUTES",
    QUADS = "QUADS",
    HAMSTRINGS = "HAMSTRINGS",
    CALVES = "CALVES",
    TRAPS = "TRAPS",
    ADDUCTORS = "ADDUCTORS",
    ABDUCTORS = "ABDUCTORS",
    LOWER_BACK = "LOWER_BACK",
    FULL_BODY = "FULL_BODY",
}

export enum ForceType {
    PUSH = 'PUSH',       // Ejercicios donde empujas el peso lejos del cuerpo (ej. Press de banca, Militar)
    PULL = 'PULL',       // Ejercicios donde jalas el peso hacia el cuerpo (ej. Dominadas, Remo)
    HINGE = 'HINGE',     // Bisagra de cadera (ej. Peso muerto, Buenos días)
    SQUAT = 'SQUAT',     // Patrón de sentadilla / Dominante de rodilla (ej. Sentadillas, Prensa)
    STATIC = 'STATIC',   // Ejercicios isométricos o de soporte (ej. Plancha abdominal, Paseo del granjero)
    ROTATIONAL = 'ROTATIONAL' // Movimientos de rotación o antirotación (ej. Press Pallof, Giros rusos)
}

@Entity()
export class Exercise {
    @PrimaryColumn('uuid')
    id: string = uuid();

    @Column('text', { nullable: false, unique: true })
    name!: string;

    @Column('text', { nullable: true })
    description!: string;

    @Column('enum', { nullable: false, enum: MuscleGroup, enumName: 'muscleGroup' })
    primaryMuscle!: MuscleGroup;


    @Column('enum', { nullable: true, enum: MuscleGroup, enumName: 'muscleGroup2' })
    secondaryMuscle?: MuscleGroup;

    @Column('enum', { nullable: false, enum: ForceType, enumName: 'forceType' })
    forceType!: ForceType;

    @Column('text', { nullable: true })
    videoUrl?: string;

    @Column('text', { nullable: true })
    imageUrl?: string;

    @CreateDateColumn()
    createdAt!: Date;

    @Column('bool', { nullable: false, default: true })
    isActive!: boolean;

}
