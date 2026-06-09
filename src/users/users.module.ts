import { Module } from '@nestjs/common';
// import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { UsersDbService } from './services/users-db.service';
import { UsersLogicService } from './services/users-logic.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { SharedModule } from 'src/_shared/shared/shared.module';
import { JwtTokenModule } from 'src/_shared/jwt-token';
import { DatabaseModule } from 'src/_shared/database';
import { UserInfo } from './entities/user-info.entity';
import { UsersInfoDbService } from './services/users-info-db.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([ User, UserInfo ]),
    SharedModule,
    JwtTokenModule,
    DatabaseModule
  ],
  controllers: [UsersController],
  providers: [ UsersDbService, UsersInfoDbService, UsersLogicService],
  exports: [ UsersDbService, UsersInfoDbService]
})
export class UsersModule {}
