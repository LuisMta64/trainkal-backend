import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { JwtStrategy } from './strategies/jwt-strategy';
import { TypeGuard } from './guards/type.guard';
import { TokenService } from './services/token.service';

@Module({
    imports: [
        // TypeOrmModule.forFeature([ User ]),
        ConfigModule,
        PassportModule.register({ defaultStrategy: 'jwt' }),
        JwtModule.registerAsync({
            imports: [ConfigModule],
            inject: [ConfigService],
            useFactory: (conf: ConfigService) => ({
                secret: conf.getOrThrow('JWT_SECRET'),
                signOptions: {
                    expiresIn: '12h'
                }
            })
        }),
    ],
    controllers: [],
    providers: [JwtStrategy, TypeGuard, TokenService],
    exports: [JwtStrategy, TypeGuard, PassportModule, JwtModule, TokenService]
})
export class JwtTokenModule { }
