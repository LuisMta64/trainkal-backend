import { Module } from '@nestjs/common';

import { AchievementsController } from './achievements.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Achievement } from './entities/achievement.entity';
import { AchievementUser } from './entities/achievement-user.entity';
import { DatabaseModule } from 'src/_shared/database';
import { JwtModule } from '@nestjs/jwt';
import { SharedModule } from 'src/_shared/shared';
import { UsersModule } from 'src/users/users.module';
import { AchievementsLogicService } from './services/achievements-logic.service';
import { AchievementsDbService } from './services/achievements-db.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([ Achievement, AchievementUser ]),
    DatabaseModule,
    JwtModule,
    SharedModule,
    UsersModule
  ],
  controllers: [AchievementsController],
  providers: [AchievementsDbService, AchievementsLogicService],
  exports: [ AchievementsDbService ]
})
export class AchievementsModule {}
