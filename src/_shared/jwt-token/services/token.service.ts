import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { TokenPayload } from '../../jwt-token';

@Injectable()
export class TokenService {
    constructor(
        private readonly jwtService: JwtService
    ){}
    public generateToken( jwtPayload: TokenPayload ){
        return this.jwtService.sign(jwtPayload)
    }
}
