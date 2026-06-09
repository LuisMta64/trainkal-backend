import { Module } from '@nestjs/common';
import { AlimentsLogicService } from './services/aliments.logic.service';
import { AlimentsController } from './aliments.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Aliment } from './entities/aliment.entity';
import { AlimentsDbService } from './services/aliment-db.service';
import { SharedModule } from 'src/_shared/shared/shared.module';
import { JwtTokenModule } from 'src/_shared/jwt-token';
import { DatabaseModule } from 'src/_shared/database';

@Module({
  imports:[
    TypeOrmModule.forFeature([Aliment]),
    SharedModule,
    JwtTokenModule,
    DatabaseModule
  ],  
  controllers: [AlimentsController],
  providers: [AlimentsLogicService, AlimentsDbService],
  exports: [AlimentsDbService]
})
export class AlimentsModule {}
