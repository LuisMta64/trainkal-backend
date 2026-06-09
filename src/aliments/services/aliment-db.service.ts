import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { FindOptionsRelations, Repository } from 'typeorm';
import { Aliment } from '../entities/aliment.entity';
import { BaseQueryService } from 'src/_shared/database/services/generic-bd.service';
import { CreateAlimentDto, UpdateAlimentDto } from '../dto/aliment.dto';
import { SearchAlimentDto } from '../dto/aliment.query';
import { Pagination } from 'src/_shared/shared/dto/pagination.dto';
import { TransactionContextService } from 'src/_shared/database/services/transaction-context.service';


@Injectable()
export class AlimentsDbService extends BaseQueryService<Aliment> {

    constructor(
        @InjectRepository(Aliment)
        repository: Repository<Aliment>,
        txContext: TransactionContextService,
    ) { super(repository, txContext) }


    public async getById(id: string, relations?: FindOptionsRelations<Aliment>) {
        const user = await this.getRepo().findOne({
            where: { id },
            relations
        })
        return user ?? undefined;
    }

    async updateById(id: string, updateDto: UpdateAlimentDto) {
        const repo = this.getRepo()
        const { ...rest } = updateDto;
        const aliment = await repo.findOne({ where: { id } });
        if (!aliment) return undefined;
        repo.merge(aliment, rest);
        return await repo.save(aliment);
    }

    public async deactiveById(id: string) {
        const repo = this.getRepo()
        const aliment = await repo.findOneBy({ id })
        if (!aliment) return undefined;
        aliment.isActive = false;
        await repo.save(aliment)
        return aliment;
    }

    public async insert(createAlimentDto: CreateAlimentDto) {
        const repo = this.getRepo()
        const aliment = repo.create(createAlimentDto);
        return await repo.save(aliment)
    }

    public async insertManyFast(createAlimentsDto: CreateAlimentDto[]) {
        const repo = this.getRepo()
        const aliment = repo.create(createAlimentsDto);
        return await repo.save(aliment)
    }


    public async saveChanges(aliment: Aliment) {
        if (!aliment) return undefined;
        return await this.getRepo().save(aliment);
    }



    //* PRESICION METHODS
    public async getByQueryParams(searchBy: SearchAlimentDto, pagination: Pagination) {
        return this.findQB('user', (qb, alias) => {
            if (searchBy.identifier) {
                qb.andWhere(`(
                        (${alias}.name) ILIKE (:identifier) OR 
                        (${alias}.brand) ILIKE (:identifier)
                    ) `, { identifier: `%${searchBy.identifier}%` })
            }
            if (searchBy.category) {
                qb.andWhere(`(
                        (${alias}.category) = (:category)
                    )`, { category: searchBy.category })
            }
        }, pagination)
    }
}
