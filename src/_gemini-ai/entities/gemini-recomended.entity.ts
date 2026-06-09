import { ColumnNumericTransformer } from "src/_shared/database";
import { User } from "src/users/entities/user.entity";
import { Column, Entity, JoinColumn, ManyToOne, OneToOne, PrimaryColumn } from "typeorm";
import { v4 as uuid } from 'uuid';

@Entity()
export class GeminiRecomendation {

    @PrimaryColumn('uuid')
    id: string = uuid();

    @Column('numeric', { precision: 10, scale: 2, nullable: false, default: 0, transformer: new ColumnNumericTransformer() })
    caloriesObjective!: number;

    @Column('numeric', { precision: 10, scale: 2, nullable: false, default: 0, transformer: new ColumnNumericTransformer() })
    sugarMaximumGrams!: number;

    @Column('numeric', { precision: 10, scale: 2, nullable: false, default: 0, transformer: new ColumnNumericTransformer() })
    carbohydratesGrams!: number;

    @Column('numeric', { precision: 10, scale: 2, nullable: false, default: 0, transformer: new ColumnNumericTransformer() })
    fatGrams!: number;

    @Column('numeric', { precision: 10, scale: 2, nullable: false, default: 0, transformer: new ColumnNumericTransformer() })
    proteinGrams!: number;

    @Column('numeric', { precision: 10, scale: 2, nullable: false, default: 0, transformer: new ColumnNumericTransformer() })
    sodiumGrams!: number;

    @Column('numeric', { precision: 10, scale: 2, nullable: false, default: 0, transformer: new ColumnNumericTransformer() })
    idealWeightKg!: number;

    @Column('numeric', { precision: 10, scale: 2, nullable: false, default: 0, transformer: new ColumnNumericTransformer() })
    weeksToReachTheGoal!: number;

    @Column('numeric', { precision: 10, scale: 2, nullable: false, default: 0, transformer: new ColumnNumericTransformer() })
    waterLiters!: number;

    @Column('numeric', { precision: 10, scale: 2, nullable: false, default: 0, transformer: new ColumnNumericTransformer() })
    maintenanceCalories!: number

    @OneToOne(() => User, user => user.userInfo)
    @JoinColumn()
    user!: User;

    
}