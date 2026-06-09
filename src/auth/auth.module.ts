import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller';
import { AuthService } from './services/auth.service';
import { UsersModule } from 'src/users/users.module';
import { SharedModule } from 'src/_shared/shared/shared.module';
import { JwtTokenModule } from 'src/_shared/jwt-token';

@Module({
  imports:[
    SharedModule,
    UsersModule,
    JwtTokenModule
  ],
  controllers: [AuthController],
  providers: [AuthService],
})
export class AuthModule {}
