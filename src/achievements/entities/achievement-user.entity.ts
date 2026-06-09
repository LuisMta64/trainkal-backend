import { User } from "src/users/entities/user.entity";
import { Column, CreateDateColumn, Entity, ManyToOne, PrimaryColumn } from "typeorm";
import { v4 as uuid } from 'uuid';
import { Achievement } from "./achievement.entity";


@Entity()
export class AchievementUser {
    @PrimaryColumn('uuid')
    id: string = uuid();

    @ManyToOne(() => User, user => user.achievements, { nullable: false })
    user!: User

    @ManyToOne(() => Achievement, a => a.users, { nullable: false })
    achievement!: Achievement

    @Column('text', { nullable: false, unique: true })
    current!: string;

    @Column('text', { nullable: false, unique: true })
    total!: string;

    @Column( 'date', { nullable: true } )
    finalDate!: Date;
    
    //* CAMPOS POR DEFECTO
    @Column('bool', { nullable: false, default: true })
    isActive!: boolean;
    
}
