import { ColumnNumericTransformer } from "src/_shared/database/helpers/value.transformer";
import { User } from "src/users/entities/user.entity";
import { Column, CreateDateColumn, Entity, ManyToOne, PrimaryColumn } from "typeorm";
import { v4 as uuid } from 'uuid';

@Entity()
export class DailyGoal {
    @PrimaryColumn('uuid')
    id: string = uuid();

    @Column('numeric', { nullable: false, transformer: new ColumnNumericTransformer() })
    
    calories!: number;

    @Column('numeric', { nullable: false, transformer: new ColumnNumericTransformer() })
    protein!: number;

    @Column('numeric', { nullable: false, transformer: new ColumnNumericTransformer() })
    carbohydrates!: number;

    @Column('numeric', { nullable: false, transformer: new ColumnNumericTransformer()})
    sugar!: number;

    @Column('numeric', { nullable: false, transformer: new ColumnNumericTransformer() })
    fat!: number;
    
    @Column('numeric', { nullable: false, transformer: new ColumnNumericTransformer() })
    sodium!: number;


    @Column('numeric', { nullable: true, transformer: new ColumnNumericTransformer() })
    waterLiters!: number;


    @ManyToOne(() => User, user => user.dailyGoals, { nullable: false })
    user!: User

    @Column('date')
    endDate!: Date;

    @CreateDateColumn()
    createdAt!: Date;

    @Column('bool', { nullable: false, default: true })
    isActive!: boolean;
}
