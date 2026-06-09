import { Column, CreateDateColumn, Entity, OneToMany, PrimaryColumn } from "typeorm";
import { v4 as uuid } from 'uuid';
import { AchievementUser } from "./achievement-user.entity";

export enum QualityAchievement{
    // ELITE='x',
    LEGENDARY='l',
    MITHYC='m',
    EPIC='e',
    RARE='r',
    COMMON='c',
}
@Entity()
export class Achievement {
    @PrimaryColumn('uuid')
    id: string = uuid();

    @Column('text', { nullable: false, unique: true })
    name!: string;

    @Column('text', { nullable: false, unique: true })
    description!: string;

    @Column('enum', { nullable: false, enum: QualityAchievement, default: QualityAchievement.COMMON, enumName: 'qualityAchievement' })
    quality!: QualityAchievement;


    @OneToMany( () => AchievementUser, a => a.user )
    users !: AchievementUser[];;


    //* CAMPOS POR DEFECTO
    @CreateDateColumn( { nullable: false, type: "date" } )
    createdAt!: Date;

    @Column('bool', { nullable: false, default: true })
    isActive!: boolean;
    
}
