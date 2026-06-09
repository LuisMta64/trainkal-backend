import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SharedModule } from 'src/_shared/shared/shared.module';
import { JwtTokenModule } from 'src/_shared/jwt-token';
import { DatabaseModule } from 'src/_shared/database';
import { DailyConsumedController } from './daily-consumed.controller';
import { DailyConsumed } from './entities/daily-consumed.entity';
import { DailyConsumedLogicService } from './services/daily-consumed-logic.service';
import { DailyConsumedDbService } from './services/daily-consumed-db.service';

@Module({
  imports:[
    TypeOrmModule.forFeature([DailyConsumed]),
    SharedModule,
    JwtTokenModule,
    DatabaseModule
  ],
  controllers: [DailyConsumedController],
  providers: [DailyConsumedLogicService, DailyConsumedDbService],
  exports: [ DailyConsumedDbService ]
})
export class DailyConsumedModule {}
