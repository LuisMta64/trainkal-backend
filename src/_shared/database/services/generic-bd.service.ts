import { Repository, FindOptionsWhere, SelectQueryBuilder, EntityManager, FindOptionsRelations } from 'typeorm';
import { Pagination } from '../../shared/dto/pagination.dto';
import { findOneWithWhere, findWithQB, findWithWhere } from '../helpers/find-with-where';
import { TransactionContextService } from './transaction-context.service';
import { ExerciseQuery } from 'src/exercises/dto/exercise.query';

export class BaseQueryService<T extends { id: string }> {

    protected constructor(
        protected readonly repository: Repository<T>,
        protected readonly txContext: TransactionContextService,
    ) { }

    protected getRepo(): Repository<T> {
        const manager = this.txContext.getManager();

        return manager
            ? manager.getRepository(this.repository.target)
            : this.repository;
    }

    async findWhere(
        where: FindOptionsWhere<T>,
        pagination?: Pagination,
        relations?: FindOptionsRelations<T>,
        // select: 
    ) {
        const repo = this.getRepo();
        return findWithWhere(repo, where, pagination, relations);
    }


    public findOneWhere(
        where: FindOptionsWhere<T> | FindOptionsWhere<T>[] = {},
        relations?: FindOptionsRelations<T>
    ) {
        const repo = this.getRepo();
        return findOneWithWhere(repo, where, relations)
    }

    async findQB(
        alias: string,
        callbackWhere?: (qb: SelectQueryBuilder<T>, alias: string) => void,
        pagination?: Pagination,
        relations?: FindOptionsRelations<T>,
    ) {
        const repo = this.getRepo();
        return findWithQB(repo, alias, callbackWhere, pagination, relations)
    }





    public async getByQueryParams(searchBy: ExerciseQuery, pagination: Pagination) {
        return this.findQB('user', (qb, alias) => {
            if (searchBy.identifier) {
                qb.andWhere(`(
                            (${alias}.name) ILIKE (:identifier) OR 
                            (${alias}.brand) ILIKE (:identifier)
                        ) `, { identifier: `%${searchBy.identifier}%` })
            }
            if (searchBy.forceType) {
                qb.andWhere(`(
                            (${alias}.forceType) = (:forceType)
                        )`, { forceType: searchBy.forceType })
            }
            if (searchBy.muscleTarget) {
                qb.andWhere(`(
                            (${alias}.primaryMuscle) = (:primaryMuscle)
                        )`, { primaryMuscle: searchBy.muscleTarget })
            }
        }, pagination)
    }
}
