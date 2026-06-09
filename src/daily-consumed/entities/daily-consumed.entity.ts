import { ColumnNumericTransformer } from "src/_shared/database/helpers/value.transformer";
import { User } from "src/users/entities/user.entity";
import { Column, CreateDateColumn, Entity, ManyToOne, PrimaryColumn } from "typeorm";
import { v4 as uuid } from 'uuid';

@Entity()
export class DailyConsumed {
    @PrimaryColumn('uuid')
    id: string = uuid();

    @CreateDateColumn({ type: 'date' })
    date!: Date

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


    @Column('numeric', { precision: 10, scale: 2, nullable: true, default: 0, transformer: new ColumnNumericTransformer() })
    waterLiters!: number;


    @ManyToOne(() => User, user => user.meals, { nullable: false })
    user!: User
}
