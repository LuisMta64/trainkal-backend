import { Controller, Post, Body, Get } from '@nestjs/common';
import { AuthService } from './services/auth.service';
import { LoginDto } from './dto/login.dto';
import { CreateUserDto } from 'src/users/dto/user.dto';
import { ApiBearerAuth, ApiCreatedResponse, ApiOkResponse } from '@nestjs/swagger';
import { LoginResponse } from './dto/login.response';
import { ApiDefaultErrorResponses, Auth, GetPayload, type TokenPayload } from 'src/_shared/jwt-token';
import { UserResponse } from 'src/users/dto/user.response';


@Controller('auth')
@ApiBearerAuth('access-token')
@ApiDefaultErrorResponses()
export class AuthController {
  constructor(
    private readonly authService: AuthService
  ) {}

  @ApiOkResponse({type: LoginResponse})
  @Post('login')
  async loginRequest( @Body() loginDto: LoginDto  ){
    return await this.authService.loginRequest( loginDto );
  }

  @ApiCreatedResponse({type: LoginResponse})
  @Post('register')
  async registerUserRequest( @Body() createUserDto: CreateUserDto  ){
    return await this.authService.registerUser( createUserDto );
  }


  @ApiOkResponse({type: UserResponse})
  @Auth()
  @Get('token')
  async getUserToken( 
    @GetPayload() payload: TokenPayload
  ){
    return await this.authService.getUserFromToken( payload );
  }

}
