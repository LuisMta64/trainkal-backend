import { Column, Entity, JoinColumn, OneToOne, PrimaryColumn } from "typeorm";
import { v4 as uuid } from 'uuid';
import { ColumnNumericTransformer } from "src/_shared/database";
import { GenderType } from "../enums/gender.enum";
import { ExerciseType } from "../enums/excersice.enum";
import { GoalType } from "../enums/goal-type.enum";
import { User } from "./user.entity";


@Entity()
export class UserInfo {
    @PrimaryColumn('uuid')
    id: string = uuid();

    @Column('numeric', { precision: 10, scale: 2, nullable: false, default: 0, transformer: new ColumnNumericTransformer() })
    weightKgs!: number;

    @Column('int', { nullable: false, default: 0, transformer: new ColumnNumericTransformer() })
    heightCm!: number;

    @Column('enum', { nullable: false, enum: GenderType, default: GenderType.MEN, enumName: 'genderType' })
    gender!: GenderType;

    @Column('int', { nullable: false, default: 18, transformer: new ColumnNumericTransformer() })
    age!: number;

    @Column('int', { nullable: false, default: 0, transformer: new ColumnNumericTransformer() })
    exercisePerWeek!: number;

    @Column('enum', { nullable: false, enum: ExerciseType, default: ExerciseType.STRENGTH, enumName: 'exerciseType' })
    exerciseType!: ExerciseType;

    @Column('enum', { nullable: false, enum: GoalType, default: GoalType.RECOMPOSITION, enumName: 'goalType' })
    goalType!: GoalType;

    @OneToOne(() => User, user => user.userInfo)
    @JoinColumn()
    user!: User;
}
