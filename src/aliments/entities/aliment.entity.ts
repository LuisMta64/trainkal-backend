import { ColumnNumericTransformer } from "src/_shared/database/helpers/value.transformer";
import { MealContent } from "src/meals/entities/meal-content.entity";
import { Meal } from "src/meals/entities/meal.entity";
import {  Column, CreateDateColumn, Entity, OneToMany, PrimaryColumn } from "typeorm";
import { v4 as uuid } from 'uuid';

export enum UnitOfMeasurement{
    GRAMOS='grs',
    LITROS='lts',
    MILILITROS='mlts',
    PIEZA='pz'
}

export enum CategoryAliment{
    PROTEIN = "p", 
    CARBOHYDRATE = "c", 
    FAT = "g", 
    VEGETABLE = "v", 
    FRUIT = "f", 
    SUPPLEMENT= "s",
    LEGUME = 'l'
}

@Entity()
export class Aliment {
    @PrimaryColumn('uuid')
    id: string = uuid();

    @Column('text', { nullable: false, unique: true })
    name!: string;

    @Column('text', { nullable: true })
    brand?: string;

    @Column('numeric', { nullable: false, transformer: new ColumnNumericTransformer() })
    portion!: number;

    @Column('enum', { nullable: false, enum: UnitOfMeasurement, default: UnitOfMeasurement.GRAMOS, enumName: 'unitOfMeasurement' })
    unit!: UnitOfMeasurement;

    @Column('numeric', { nullable: false, transformer: new ColumnNumericTransformer() })
    calories!: number;


    @Column('numeric', { nullable: false, transformer: new ColumnNumericTransformer() })
    protein!: number;

    @Column('numeric', { nullable: false, transformer: new ColumnNumericTransformer() })
    carbohydrates!: number;

    @Column('numeric', { nullable: false, transformer: new ColumnNumericTransformer() })
    sugar!: number;

    @Column('numeric', { nullable: false, transformer: new ColumnNumericTransformer() })
    fat!: number;


    @Column('numeric', { default: 0, transformer: new ColumnNumericTransformer() }) 
    sodium!: number;

    @Column('enum', { nullable: false, enum: CategoryAliment, enumName: 'categoryAliment' })
    category!: CategoryAliment;

    @Column('text', { nullable: true, unique: true }) 
    barcode?: string;


    @CreateDateColumn()
    createdAt!: Date;

    @Column('bool', { nullable: false, default: true })
    isActive!: boolean;



    @OneToMany( () => MealContent, meal => meal.aliment )
    meals!: MealContent[];
}


