import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { User } from 'src/users/entities/user.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ConfigService } from '@nestjs/config';
import { TokenPayload } from '../interfaces/jwt-payload.interface';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(
    // @InjectRepository(User)
    // private readonly userRespository: Repository<User>,

    configService: ConfigService,
  ) {
    super({
      secretOrKey: configService.get('JWT_SECRET')!,
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
    });
  }
  
   validate(payload: TokenPayload): TokenPayload {
    // const { id } = payload;
    // const user = await this.userRespository.findOneBy({ id });
    // if (!user) throw new UnauthorizedException('Token invalido');
    // if (!user.isActive)
    //   throw new UnauthorizedException('Usuario deshabilitado temporalmente');
    // console.log(user)
    return payload;
  }
}
