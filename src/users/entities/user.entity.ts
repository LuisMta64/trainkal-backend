import { BeforeInsert, BeforeUpdate, Column, CreateDateColumn, Entity, OneToMany, OneToOne, PrimaryColumn } from "typeorm";
import * as bcrypt from 'bcrypt';
import { v4 as uuid } from 'uuid';
import { UserType } from "../enums/user-type.enum";
import { DailyGoal } from "src/daily-goal/entities/daily-goal.entity";
import { Meal } from "src/meals/entities/meal.entity";
import { Achievement } from "src/achievements/entities/achievement.entity";
import { AchievementUser } from "src/achievements/entities/achievement-user.entity";
import { ColumnNumericTransformer } from "src/_shared/database";
import { UserInfo } from "./user-info.entity";
import { GeminiRecomendation } from "src/_gemini-ai/entities/gemini-recomended.entity";


@Entity()
export class User {
    @PrimaryColumn('uuid')
    id: string = uuid();

    @Column('text', { nullable: false, unique: true })
    username!: string;

    @Column('text', { nullable: false, unique: true })
    email!: string;

    @Column('text', { nullable: false })
    name!: string;

    @Column('text', { nullable: false, unique: true })
    phone!: string;

    @Column('text', { nullable: false, select: false })
    password!: string;


    @Column('enum', { nullable: false, enum: UserType, default: UserType.USER, enumName: 'userType' })
    userType!: UserType;


    @Column('int', { nullable: false, default: 0, transformer: new ColumnNumericTransformer() })
    streak!: number;


    //* CAMPOS POR DEFECTO
    @CreateDateColumn( { nullable: false, type: "date" } )
    createdAt!: Date;

    @Column('bool', { nullable: false, default: true })
    isActive!: boolean;
    





    @OneToOne(() => UserInfo, u => u.user)
    userInfo!: UserInfo;

    @OneToOne(() => GeminiRecomendation, u => u.user)
    geminiRecomendation!: GeminiRecomendation;




    @OneToMany( () => DailyGoal, goal => goal.user )
    dailyGoals!: DailyGoal[];


    @OneToMany( () => Meal, meal => meal.user )
    meals!: Meal[];


    @OneToMany( () => AchievementUser, a => a.user )
    achievements!: AchievementUser[];

    //* EVENTOS DE ENTIDAD
    @BeforeInsert()
    encryptPassword(){
        this.password = bcrypt.hashSync( this.password, 10);
    }

    @BeforeUpdate()
    encryptPasswordUpdate(){
        if(this.password) this.password = bcrypt.hashSync( this.password, 10);
    }
}
