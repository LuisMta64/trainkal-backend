import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from '../entities/user.entity';
import { FindOptionsRelations, Repository } from 'typeorm';
import { Pagination } from 'src/_shared/shared/dto/pagination.dto';
import { CreateUserDto, UpdateUserDto } from '../dto/user.dto';
import * as bcrypt from 'bcrypt';
import { SearchUserDto } from '../dto/user.query';
import { BaseQueryService } from 'src/_shared/database/services/generic-bd.service';
import { TransactionContextService } from 'src/_shared/database/services/transaction-context.service';

@Injectable()
export class UsersDbService extends BaseQueryService<User> {

    constructor(
        @InjectRepository(User)
        repository: Repository<User>,
        txContext: TransactionContextService,
    ) { super(repository, txContext) }


    //* CRUD METHODS
    public async getById(id: string, relations?: FindOptionsRelations<User>) {
        const user = await this.getRepo().findOne({
            where: { id },
            relations
        })
        return user ?? undefined;
    }

    async updateById(id: string, updateDto: UpdateUserDto) {
        const { ...rest } = updateDto;
        const user = await this.repository.findOne({ where: { id } });
        if (!user) return undefined;
        this.repository.merge(user, rest);
        return await this.getRepo().save(user);
    }

    async sumStreak(userId: string) {
        const user = await this.findOneWhere({ id: userId });
        if (!user) return undefined;
        user.streak += 1;
        return await this.getRepo().save(user)

    }

    async resetStreak(userId: string) {
        const user = await this.findOneWhere({ id: userId });
        if (!user) return undefined;
        user.streak = 0;
        return await this.getRepo().save(user)

    }

    public async deactiveById(id: string) {
        const user = await this.getRepo().findOneBy({ id })
        if (!user) return undefined;
        user.isActive = false;
        await this.getRepo().save(user)
        return user;
    }

    public async insert(createUserDto: CreateUserDto) {
        const user = this.getRepo().create(createUserDto);
        return await this.getRepo().save(user);
    }


    public async save(user: User) {
        return await this.getRepo().save(user);
    }


    //* PRESICION METHODS
    public async getByIdentifierAndPassword(identifier: string, password: string) {
        const partialUser = await this.repository
            .createQueryBuilder('u')
            .select(['u.id', 'u.password'])
            .where('u.isActive = :isActive', { isActive: true })
            .andWhere('(u.username = :identifier OR u.email = :identifier)', { identifier })
            .getOne();

        if (!partialUser) return undefined;
        const isMatch = await bcrypt.compare(password, partialUser.password);
        if (!isMatch) return undefined;
        return await this.getRepo().findOneBy({ id: partialUser.id }) ?? undefined;
    }

    public async getByQueryParams(searchBy: SearchUserDto, pagination: Pagination, relations?: FindOptionsRelations<User>) {
        return this.findQB('user', (qb, alias) => {
            if (searchBy.identifier) {
                qb.andWhere(`(
                    (${alias}.name) ILIKE (:identifier) OR 
                    (${alias}.username) ILIKE (:identifier)
                ) `, { identifier: `%${searchBy.identifier}%` })
            }
            if (searchBy.userType) {
                qb.andWhere(`(
                    (${alias}.userType) = (:userType) 
                ) `, { userType: `%${searchBy.userType}%` })
            }
        }, pagination, relations)
    }
    
}
