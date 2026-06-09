import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from '../entities/user.entity';
import { FindOptionsRelations, Repository } from 'typeorm';
import { Pagination } from 'src/_shared/shared/dto/pagination.dto';
import { CreateUserDto } from '../dto/user.dto';
import * as bcrypt from 'bcrypt';
import { SearchUserDto } from '../dto/user.query';
import { BaseQueryService } from 'src/_shared/database/services/generic-bd.service';
import { TransactionContextService } from 'src/_shared/database/services/transaction-context.service';
import { UserInfo } from '../entities/user-info.entity';
import { CreateUserInfoDto } from '../dto/user-info.dto';

@Injectable()
export class UsersInfoDbService extends BaseQueryService<UserInfo> {

    constructor(
        @InjectRepository(UserInfo)
        repository: Repository<UserInfo>,
        txContext: TransactionContextService,
    ) { super(repository, txContext) }


    //* CRUD METHODS
    public async getById(id: string, relations?: FindOptionsRelations<UserInfo>) {
        const user = await this.getRepo().findOne({
            where: { id },
            relations
        })
        return user ?? undefined;
    }


    async insert(createinfoDto: CreateUserInfoDto ) {
        const meal = await this.repository.create({
            ...createinfoDto,
            user: { id: createinfoDto.userId },
        })
        return await this.getRepo().save(meal)
    }


    public async save(user: User) {
        return await this.getRepo().save(user);
    }

    
    public async saveChanges(user: User) {
        if (!user) return undefined;
        return await this.getRepo().save(user);
    }

    
}
