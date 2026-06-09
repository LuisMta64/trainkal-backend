import { ColumnNumericTransformer } from "src/_shared/database/helpers/value.transformer";
import { User } from "src/users/entities/user.entity";
import { Column, CreateDateColumn, Entity, ManyToOne, OneToMany, PrimaryColumn } from "typeorm";
import { v4 as uuid } from 'uuid';
import { MealContent } from "./meal-content.entity";
import { TypeMeal } from "../enum/type-meal.enum";


@Entity()
export class Meal {
    @PrimaryColumn('uuid')
    id: string = uuid();

    @Column('enum', { nullable: false, enum: TypeMeal, enumName: 'typeMeal' })
    type!: TypeMeal;

    @ManyToOne(() => User, user => user.meals, { nullable: false })
    user!: User

    @OneToMany( () => MealContent, content => content.meal )
    contentMeal!: MealContent[];



    
    @Column('numeric', { precision: 10, scale: 2, nullable: false, default: 0, transformer: new ColumnNumericTransformer() })
    calories!: number;

    @Column('numeric', { precision: 10, scale: 2, nullable: false, default: 0, transformer: new ColumnNumericTransformer() })
    protein!: number;

    @Column('numeric', { precision: 10, scale: 2, nullable: false, default: 0, transformer: new ColumnNumericTransformer() })
    carbohydrates!: number;

    @Column('numeric', { precision: 10, scale: 2, nullable: false, default: 0, transformer: new ColumnNumericTransformer() })
    sugar!: number;

    @Column('numeric', { precision: 10, scale: 2, nullable: false, default: 0, transformer: new ColumnNumericTransformer() })
    fat!: number;

    @Column('numeric', { precision: 10, scale: 2, nullable: false, default: 0, transformer: new ColumnNumericTransformer() })
    sodium!: number;

    
    @CreateDateColumn()
    createdAt!: Date;
}


