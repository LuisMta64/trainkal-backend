import { Body, Controller, Get, Post, Query } from '@nestjs/common';
import { ApiBearerAuth, ApiOkResponse } from '@nestjs/swagger';
import { UsersLogicService } from './services/users-logic.service';
import { ResponseUserList } from './dto/user.response';
import { extractSearchUsers, GetUsersQueryDto } from './dto/user.query';

import { extractPagination } from 'src/_shared/database';
import * as jwtToken from 'src/_shared/jwt-token';
// import TokenPayload from 'src/_shared/jwt-token';
import { UserType } from './enums/user-type.enum';
import { StreakResponse } from './dto/streak.response';
import { CreateUserInfoDto } from './dto/user-info.dto';
import { UserInfoResponse } from './dto/user-info.response';

@ApiBearerAuth('access-token')
@jwtToken.ApiDefaultErrorResponses()
@Controller('users')
export class UsersController {
  constructor(
    private readonly usersLogicService: UsersLogicService
  ) { }

  @ApiOkResponse({ type: ResponseUserList })
  @jwtToken.Auth()
  @Get()
  async getUsers(
    @Query() getUsersQueryDto: GetUsersQueryDto,
  ){
    const pagination = extractPagination(getUsersQueryDto)
    const search = extractSearchUsers(getUsersQueryDto)
    return this.usersLogicService.getAllUsers( pagination, search )
  }


  @ApiOkResponse({ type: StreakResponse })
  @jwtToken.Auth()
  @Get('streak/mine')
  async getStreakUsers(
    @jwtToken.GetPayload() payload: jwtToken.TokenPayload
  ){
    return this.usersLogicService.getStreak( payload.id )
  }



  @ApiOkResponse({ type: UserInfoResponse })
  @jwtToken.Auth()
  @Post('info')
  async postInfo (
    @jwtToken.GetPayload() payload: jwtToken.TokenPayload,
    @Body() createInfoDto: CreateUserInfoDto
  ){
    return this.usersLogicService.createInfo( payload, createInfoDto )
  }


  @ApiOkResponse({ type: UserInfoResponse })
  @jwtToken.Auth()
  @Get('info')
  async getInfo (
    @jwtToken.GetPayload() payload: jwtToken.TokenPayload
  ){
    return this.usersLogicService.getInfo( payload )
  }

}
