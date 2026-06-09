import { Module } from '@nestjs/common';
import { loadEnvironmentsDev } from './environments';
import { ClsModule } from 'nestjs-cls';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SharedModule } from './_shared/shared';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { GeminiAiModule } from './_gemini-ai/gemini-ai.module';
import { JwtTokenModule } from './_shared/jwt-token';
import { DatabaseModule } from './_shared/database';
import { DailyGoalModule } from './daily-goal/daily-goal.module';
import { AlimentsModule } from './aliments/aliments.module';
import { MealsModule } from './meals/meals.module';
import { AchievementsModule } from './achievements/achievements.module';
import { ExercisesModule } from './exercises/exercises.module';


@Module({
  imports: [
    ClsModule.forRoot({
      global: true,
      middleware: { mount: true },
    }),
    ConfigModule.forRoot({
      isGlobal: true,
      load: [loadEnvironmentsDev]
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: 'postgres',
        database: config.getOrThrow('POSTGRES_DB'),
        host: config.getOrThrow('POSTGRES_HOST'),
        username: config.getOrThrow('POSTGRES_USER'),
        password: config.getOrThrow('POSTGRES_PASSWORD'),
        port: config.getOrThrow('POSTGRES_PORT'),
        autoLoadEntities: true,
        synchronize: true,
      })
    }),
    SharedModule,
    UsersModule,
    AuthModule,
    GeminiAiModule,
    DatabaseModule,
    JwtTokenModule,
    DailyGoalModule,
    AlimentsModule,
    MealsModule,
    AchievementsModule,
    ExercisesModule
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
