import { Injectable, NotFoundException } from '@nestjs/common';
import { UsersDbService } from './users-db.service';
import { Pagination } from 'src/_shared/shared/dto/pagination.dto';
import { User } from '../entities/user.entity';
import { BaseResponse } from 'src/_shared/shared/dto/base.response';
import { SearchUserDto } from '../dto/user.query';
import { UserType } from '../enums/user-type.enum';
import { TokenPayload } from 'src/_shared/jwt-token';
import { CreateUserInfoDto } from '../dto/user-info.dto';
import { UsersInfoDbService } from './users-info-db.service';
import { UserInfoResponse, userInfoToResponse } from '../dto/user-info.response';

@Injectable()
export class UsersLogicService {
    constructor(
        private readonly userDbService: UsersDbService,
        private readonly usersInfoDbService: UsersInfoDbService,
    ){}

    public async getAllUsers( pagination: Pagination, searchBy?: SearchUserDto ): Promise<BaseResponse<User[]>>{
        if(searchBy){
            const { data, total } = await this.userDbService.getByQueryParams( searchBy, pagination)
            return { data, total }
        }
        const { data, total } = await this.userDbService.findWhere( { }, pagination);
        return { data, total }
    }

    public async getStreak( userId: string ){
        const user = await this.userDbService.findOneWhere( { id: userId });
        if(!user) throw new NotFoundException('User with id not found')
        const streak = { streak: user.streak }
        return streak
    }

    public async getAdmins( pagination: Pagination ){
        const { data, total } = await this.userDbService.findWhere({ userType: UserType.ADMIN } ,pagination);
        return { data, total };
    }
    
    public async getUsers( pagination: Pagination ): Promise<BaseResponse<User[]>>{
        const { data: users, total} = await this.userDbService.findWhere({ userType: UserType.USER } ,pagination);
        return {
            data: users,
            total
        }
    }



    public async createInfo( payload: TokenPayload, createInfoDto: CreateUserInfoDto ): Promise<UserInfoResponse>{
        createInfoDto.userId = payload.id;
        const userInfo = await this.usersInfoDbService.insert( createInfoDto );
        const userInfoResponse = await this.usersInfoDbService.findOneWhere({ id: userInfo.id }, { user: true })
        if(!userInfoResponse) throw new NotFoundException('userInfoResponse with ${id} not found')
        return userInfoToResponse(userInfoResponse);
    }


    public async getInfo( payload: TokenPayload ): Promise<UserInfoResponse>{
        const userInfoResponse = await this.usersInfoDbService.findOneWhere({ user: { id: payload.id } }, { user: true })
        if(!userInfoResponse) throw new NotFoundException('userInfoResponse with ${id} not found')
        return userInfoToResponse(userInfoResponse);
    }
    
    
}
