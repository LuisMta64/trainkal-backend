import { Injectable, NotFoundException } from "@nestjs/common";
import { LoginDto } from "../dto/login.dto";
import { UsersDbService } from "src/users/services/users-db.service";
import { LoginResponse } from "../dto/login.response";
import { CreateUserDto } from "src/users/dto/user.dto";
import { TokenPayload } from "src/_shared/jwt-token/interfaces/jwt-payload.interface";
import { TokenService } from "src/_shared/jwt-token/services/token.service";

@Injectable()
export class AuthService{
    constructor(
        private readonly usersDbService: UsersDbService,
        private readonly tokenService: TokenService
    ){}

    public async loginRequest( { identifier, password }: LoginDto ): Promise<LoginResponse>{
        const user = await this.usersDbService.getByIdentifierAndPassword( identifier, password );
        if( !user ) throw new NotFoundException('Usuario no encontrado!');
        const { id, username, email, userType } = user;
        const token = this.tokenService.generateToken({ id, username, email, userType });
        return { token, user };
    }

    public async registerUser( createUserDto: CreateUserDto ): Promise<LoginResponse>{
        const user = await this.usersDbService.insert( createUserDto );
        const { id, username, email, userType } = user;
        const token = this.tokenService.generateToken({ id, username, email, userType });
        return { token, user };
    }

    public async getUserFromToken( payload: TokenPayload ){
        return await this.usersDbService.getById( payload.id )
    }

}