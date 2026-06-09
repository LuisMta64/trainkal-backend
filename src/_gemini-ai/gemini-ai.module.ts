import { Module } from '@nestjs/common';
import { GeminiAiService } from './services/gemini-ai.service';
import { GeminiAiController } from './gemini-ai.controller';
import { SharedModule } from 'src/_shared/shared/shared.module';
import { JwtTokenModule } from 'src/_shared/jwt-token';
import { DatabaseModule } from 'src/_shared/database';
import { TypeOrmModule } from '@nestjs/typeorm';
import { GeminiRecomendation } from './entities/gemini-recomended.entity';
import { GeminiRecomendationDbService } from './services/gemini-recomended-db.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([ GeminiRecomendation ]),
    SharedModule,
    JwtTokenModule,
    DatabaseModule,
  ],
  controllers: [GeminiAiController],
  providers: [GeminiAiService, GeminiRecomendationDbService],
  exports: [GeminiAiService, GeminiRecomendationDbService]
})
export class GeminiAiModule {}
