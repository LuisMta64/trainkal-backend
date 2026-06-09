import { Column, CreateDateColumn, Entity, ManyToOne, PrimaryColumn } from "typeorm";
import { Meal } from "./meal.entity";
import { ColumnNumericTransformer } from "src/_shared/database/helpers/value.transformer";
import { v4 as uuid } from 'uuid';
import { Aliment, UnitOfMeasurement } from "src/aliments/entities/aliment.entity";

@Entity()
export class MealContent {
    @PrimaryColumn('uuid')
    id: string = uuid();

    @ManyToOne(() => Meal, meal => meal.contentMeal, { nullable: false })
    meal!: Meal

    @Column('numeric', { nullable: false })
    quantity!: number;

    @ManyToOne(() => Aliment, aliment => aliment.meals, { nullable: true })
    aliment?: Aliment


    @Column('enum', { nullable: false, enum: UnitOfMeasurement, default: UnitOfMeasurement.GRAMOS, enumName: 'unitOfMeasurement' })
    unit!: UnitOfMeasurement;
    


    @Column('text', { nullable: true })
    description?: string

    @Column('numeric', { precision: 10, scale: 2, nullable: false, transformer: new ColumnNumericTransformer() })
    calories!: number;

    @Column('numeric', { precision: 10, scale: 2, nullable: false, transformer: new ColumnNumericTransformer() })
    protein!: number;

    @Column('numeric', { precision: 10, scale: 2, nullable: false, transformer: new ColumnNumericTransformer() })
    carbohydrates!: number;

    @Column('numeric', { precision: 10, scale: 2, nullable: false, transformer: new ColumnNumericTransformer() })
    sugar!: number;

    @Column('numeric', { precision: 10, scale: 2, nullable: false, transformer: new ColumnNumericTransformer() })
    fat!: number;

    @Column('numeric', { precision: 10, scale: 2, nullable: false, transformer: new ColumnNumericTransformer() })
    sodium!: number;

    @CreateDateColumn()
    createdAt!: Date;
}